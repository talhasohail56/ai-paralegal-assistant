import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '@/lib/db';
import { sendWelcomeEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email, otp, password, name } = await request.json();

    // Validate input
    if (!email || !otp) {
      return NextResponse.json(
        { error: 'Email and OTP are required' },
        { status: 400 }
      );
    }

    // Find the OTP record
    const otpRecord = await db.emailVerification.findFirst({
      where: {
        email,
        otp,
        isUsed: false,
        expiresAt: {
          gt: new Date() // Not expired
        }
      }
    });

    if (!otpRecord) {
      return NextResponse.json(
        { error: 'Invalid or expired verification code' },
        { status: 400 }
      );
    }

    // Mark OTP as used
    await db.emailVerification.update({
      where: { id: otpRecord.id },
      data: { isUsed: true }
    });

    // Check if user already exists (for Google auth users)
    let user = await db.user.findUnique({
      where: { email }
    });

    let isNewUser = false;
    let wasJustVerified = false;

    if (user) {
      // Check if user was previously unverified (Google auth users)
      wasJustVerified = !user.isVerified;
      
      // Update existing user to verified
      user = await db.user.update({
        where: { id: user.id },
        data: { 
          isVerified: true,
          name: name || user.name
        }
      });
    } else {
      // Create new user (for manual registration)
      if (!password) {
        return NextResponse.json(
          { error: 'Password is required for new users' },
          { status: 400 }
        );
      }

      const hashedPassword = await bcrypt.hash(password, 12);
      
      user = await db.user.create({
        data: {
          email,
          password: hashedPassword,
          name: name || null,
          isVerified: true
        }
      });
      isNewUser = true;
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        name: user.name 
      },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    // Send welcome email for new users or users who were just verified
    if (isNewUser || wasJustVerified) {
      await sendWelcomeEmail(email, user.name || undefined);
    }

    // Set HTTP-only cookie
    const response = NextResponse.json(
      { 
        success: true, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name 
        } 
      },
      { status: 200 }
    );

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    });

    return response;
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
