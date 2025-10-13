import nodemailer from 'nodemailer';
import crypto from 'crypto';
import { db } from './db';

// Create a transporter for sending emails
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'your-email@gmail.com',
      pass: process.env.EMAIL_PASS || 'your-app-password'
    }
  });
};

// Generate a 6-digit OTP
export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Generate content hash for email deduplication
const generateContentHash = (email: string, type: string, subject: string, content: string): string => {
  return crypto.createHash('sha256')
    .update(`${email}:${type}:${subject}:${content}`)
    .digest('hex');
};

// Check if email was recently sent (cache hit)
export const isEmailCached = async (email: string, type: string, subject: string, content: string): Promise<boolean> => {
  try {
    const contentHash = generateContentHash(email, type, subject, content);
    const cacheEntry = await db.emailCache.findFirst({
      where: {
        email,
        type,
        content: contentHash,
        expiresAt: {
          gt: new Date() // Cache entry is still valid
        }
      }
    });
    return !!cacheEntry;
  } catch (error) {
    console.error('Error checking email cache:', error);
    return false; // If cache check fails, allow sending
  }
};

// Store email in cache
export const cacheEmail = async (email: string, type: string, subject: string, content: string, expiresInMinutes: number = 5): Promise<void> => {
  try {
    const contentHash = generateContentHash(email, type, subject, content);
    const expiresAt = new Date(Date.now() + expiresInMinutes * 60 * 1000);
    
    await db.emailCache.create({
      data: {
        email,
        type,
        subject,
        content: contentHash,
        expiresAt
      }
    });
  } catch (error) {
    console.error('Error caching email:', error);
    // Don't throw error - caching failure shouldn't prevent email sending
  }
};

// Clean up expired cache entries
export const cleanupEmailCache = async (): Promise<void> => {
  try {
    await db.emailCache.deleteMany({
      where: {
        expiresAt: {
          lt: new Date()
        }
      }
    });
  } catch (error) {
    console.error('Error cleaning up email cache:', error);
  }
};

// Send OTP email
export const sendOTPEmail = async (email: string, otp: string, name?: string): Promise<boolean> => {
  try {
    const subject = 'Verify Your Email - AI Paralegal Assistant';
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 20px;">
          <h1 style="color: white; margin: 0; font-size: 28px;">AI Paralegal Assistant</h1>
          <p style="color: white; margin: 10px 0 0 0; opacity: 0.9;">Email Verification</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 30px; border-radius: 10px; text-align: center;">
          <h2 style="color: #333; margin-bottom: 20px;">Verify Your Email Address</h2>
          <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
            ${name ? `Hi ${name},` : 'Hello,'}<br>
            Thank you for registering with AI Paralegal Assistant. To complete your registration, please verify your email address using the OTP code below:
          </p>
          
          <div style="background: white; border: 2px dashed #667eea; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #667eea; font-size: 32px; letter-spacing: 5px; margin: 0; font-family: 'Courier New', monospace;">${otp}</h3>
          </div>
          
          <p style="color: #666; font-size: 14px; margin-top: 20px;">
            This code will expire in 10 minutes for security reasons.
          </p>
          
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin-top: 20px;">
            <p style="color: #856404; margin: 0; font-size: 14px;">
              <strong>Security Note:</strong> If you didn't request this verification, please ignore this email.
            </p>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
          <p>© 2024 AI Paralegal Assistant. All rights reserved.</p>
        </div>
      </div>
    `;

    // Check if this email was recently sent (cache hit)
    const isCached = await isEmailCached(email, 'otp', subject, htmlContent);
    if (isCached) {
      console.log(`OTP email to ${email} was recently sent, skipping duplicate send`);
      return true; // Return true as email was "sent" (cached)
    }

    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: email,
      subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    
    // Cache the email to prevent duplicates (cache for 2 minutes)
    await cacheEmail(email, 'otp', subject, htmlContent, 2);
    
    return true;
  } catch (error) {
    console.error('Error sending OTP email:', error);
    return false;
  }
};

// Send welcome email after successful verification
export const sendWelcomeEmail = async (email: string, name?: string): Promise<boolean> => {
  try {
    const subject = 'Welcome to AI Paralegal Assistant!';
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 20px;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to AI Paralegal Assistant!</h1>
        </div>
        
        <div style="background: #f8f9fa; padding: 30px; border-radius: 10px;">
          <h2 style="color: #333; margin-bottom: 20px;">🎉 Your account is now verified!</h2>
          <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
            ${name ? `Hi ${name},` : 'Hello,'}<br>
            Congratulations! Your email has been successfully verified and your account is now active.
          </p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #667eea; margin-bottom: 15px;">What's Next?</h3>
            <ul style="color: #666; line-height: 1.8;">
              <li>Access your personalized dashboard</li>
              <li>Start using AI-powered legal analysis</li>
              <li>Upload and analyze legal documents</li>
              <li>Get intelligent insights and recommendations</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="${process.env.APP_URL || 'http://localhost:3000'}/dashboard" 
               style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
              Go to Dashboard
            </a>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
          <p>© 2024 AI Paralegal Assistant. All rights reserved.</p>
        </div>
      </div>
    `;

    // Check if this email was recently sent (cache hit)
    const isCached = await isEmailCached(email, 'welcome', subject, htmlContent);
    if (isCached) {
      console.log(`Welcome email to ${email} was recently sent, skipping duplicate send`);
      return true; // Return true as email was "sent" (cached)
    }

    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: email,
      subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    
    // Cache the email to prevent duplicates (cache for 1 hour)
    await cacheEmail(email, 'welcome', subject, htmlContent, 60);
    
    return true;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return false;
  }
};
