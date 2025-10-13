import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import { db } from '@/lib/db';
import jwt from 'jsonwebtoken';

// Google OAuth configuration
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

export async function POST(request: NextRequest) {
  try {
    const { action, code } = await request.json();

    if (action === 'initiate') {
      // Generate Google OAuth URL
      const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: ['profile', 'email'],
        prompt: 'consent'
      });

      return NextResponse.json({ authUrl });
    }

    if (action === 'callback') {
      // Exchange authorization code for tokens
      const { tokens } = await oauth2Client.getToken(code);
      oauth2Client.setCredentials(tokens);

      // Get user info from Google
      const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
      const { data } = await oauth2.userinfo.get();

      if (!data.email) {
        return NextResponse.json({ error: 'Email not found' }, { status: 400 });
      }

      // Check if user exists in database
      let user = await db.user.findUnique({
        where: { email: data.email }
      });

      if (!user) {
        // Create new user (unverified initially)
        user = await db.user.create({
          data: {
            email: data.email,
            name: data.name || null,
            isVerified: false
          }
        });
      }

      // Check if user is verified
      if (!user.isVerified) {
        // Send OTP for email verification
        const { generateOTP, sendOTPEmail } = await import('@/lib/email');
        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        // Delete any existing OTP for this email
        await db.emailVerification.deleteMany({
          where: { email: data.email }
        });

        // Store OTP in database
        await db.emailVerification.create({
          data: {
            email: data.email,
            otp,
            expiresAt
          }
        });

        // Send OTP email
        await sendOTPEmail(data.email, otp, data.name || undefined);

        return NextResponse.json(
          { 
            success: false, 
            requiresVerification: true,
            message: 'Please verify your email address. A verification code has been sent to your email.',
            email: data.email
          },
          { status: 200 }
        );
      }

      // Note: Welcome email is only sent during initial verification, not on every login

      // Generate JWT token for verified user
      const token = jwt.sign(
        { 
          userId: user.id,
          email: user.email, 
          name: user.name
        },
        process.env.JWT_SECRET || 'fallback-secret',
        { expiresIn: '7d' }
      );

      return NextResponse.json({ 
        success: true,
        token,
        user: { 
          id: user.id,
          email: user.email,
          name: user.name
        }
      });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });

  } catch (error) {
    console.error('Google Auth Error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
