# OTP Email Verification System

## Overview
The AI Paralegal Assistant now includes a comprehensive email verification system that requires users to verify their email address with a 6-digit OTP (One-Time Password) before they can access the platform.

## Features

### 🔐 **Dual Authentication Methods**
- **Manual Registration**: Users register with email/password and receive OTP
- **Google OAuth**: Users sign in with Google but still need email verification

### 📧 **Email Verification Flow**
1. User enters registration details or signs in with Google
2. System generates a 6-digit OTP code
3. OTP is sent to user's email address
4. User enters OTP to complete verification
5. Account is activated and user gains access

### ⏰ **Security Features**
- OTP expires after 10 minutes
- Each OTP can only be used once
- Automatic cleanup of expired OTPs
- Secure password hashing with bcryptjs
- JWT tokens for session management

## Database Schema

### Users Table
```sql
CREATE TABLE "users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL UNIQUE,
    "password" TEXT,                    -- Nullable for Google OAuth users
    "name" TEXT,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
```

### Email Verifications Table
```sql
CREATE TABLE "email_verifications" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "otp" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "isUsed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### 1. Send OTP
**POST** `/api/auth/send-otp`
- Sends 6-digit OTP to user's email
- Validates email format
- Prevents duplicate registrations

### 2. Verify OTP
**POST** `/api/auth/verify-otp`
- Verifies OTP code
- Creates user account (for manual registration)
- Updates user verification status (for Google OAuth)
- Generates JWT token and sets HTTP-only cookie

### 3. Google OAuth (Updated)
**POST** `/api/auth/google`
- Handles Google OAuth flow
- Creates unverified user account
- Sends OTP for email verification
- Returns verification requirement if user not verified

## Email Templates

### OTP Verification Email
- Professional design with gradient header
- Large, easy-to-read 6-digit code
- Security warnings and expiration notice
- Branded with AI Paralegal Assistant styling

### Welcome Email
- Sent after successful verification
- Welcome message and next steps
- Direct link to dashboard
- Feature highlights

## User Experience

### Registration Flow
1. **Step 1**: User fills registration form
2. **Step 2**: System sends OTP to email
3. **Step 3**: User enters 6-digit code
4. **Step 4**: Account created and user logged in

### Google OAuth Flow
1. **Step 1**: User clicks "Continue with Google"
2. **Step 2**: Google OAuth authentication
3. **Step 3**: System sends OTP to Google email
4. **Step 4**: User enters OTP to verify email
5. **Step 5**: Account verified and user logged in

### Login Flow
- Existing verified users can login normally
- Unverified users are prompted to verify email
- OTP verification step integrated into login process

## Security Considerations

### Email Security
- OTPs are randomly generated 6-digit numbers
- Expiration time prevents replay attacks
- One-time use prevents multiple verifications
- Email delivery confirmation

### Database Security
- Passwords hashed with bcryptjs (12 rounds)
- JWT tokens with 7-day expiration
- HTTP-only cookies prevent XSS attacks
- SQL injection protection via Prisma ORM

### Session Management
- JWT tokens contain user ID, email, and name
- Tokens verified against database on each request
- Automatic logout on token expiration
- Secure cookie settings for production

## Configuration

### Environment Variables Required
```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Database
DATABASE_URL="file:./dev.db"

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# App URL
APP_URL=http://localhost:3000
```

### Gmail App Password Setup
1. Enable 2-factor authentication on Gmail
2. Generate an App Password for the application
3. Use the App Password in `EMAIL_PASS` environment variable

## Testing

### Manual Testing
1. Register a new account
2. Check email for OTP
3. Enter OTP to verify
4. Test Google OAuth flow
5. Verify email verification requirement

### Database Testing
```bash
# View users
sqlite3 prisma/dev.db "SELECT * FROM users;"

# View OTP records
sqlite3 prisma/dev.db "SELECT * FROM email_verifications;"

# Clean up test data
sqlite3 prisma/dev.db "DELETE FROM email_verifications WHERE email='test@example.com';"
```

## Benefits

### For Users
- ✅ Secure account creation
- ✅ Email ownership verification
- ✅ Protection against fake accounts
- ✅ Professional email experience

### For Platform
- ✅ Reduced spam and fake accounts
- ✅ Verified user base
- ✅ Enhanced security
- ✅ Professional authentication flow
- ✅ Compliance with email verification best practices

## Future Enhancements

### Potential Improvements
- SMS OTP as alternative to email
- Resend OTP functionality
- OTP rate limiting
- Email template customization
- Multi-language support
- Admin panel for user management

This OTP verification system provides a robust, secure, and user-friendly authentication experience that ensures only verified users can access the AI Paralegal Assistant platform.
