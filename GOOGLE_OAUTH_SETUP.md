# Google OAuth Setup Guide

## 1. Google Cloud Console Setup

### Step 1: Create a Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API

### Step 2: Configure OAuth Consent Screen
1. Go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in the required information:
   - App name: "AI Paralegal Assistant"
   - User support email: your email
   - Developer contact: your email
4. Add scopes: `../auth/userinfo.email` and `../auth/userinfo.profile`
5. Add test users (your email addresses)

### Step 3: Create OAuth 2.0 Credentials
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Application type: "Web application"
4. Name: "AI Paralegal Assistant Web Client"
5. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/google/callback`
   - `https://yourdomain.com/api/auth/google/callback` (for production)
6. Copy the Client ID and Client Secret

## 2. Gmail App Password Setup

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Enable 2-Factor Authentication

### Step 2: Generate App Password
1. Go to Google Account > Security > 2-Step Verification
2. Click "App passwords"
3. Select "Mail" and "Other (Custom name)"
4. Enter "AI Paralegal Assistant"
5. Copy the generated 16-character password

## 3. Environment Variables

Create a `.env.local` file in your project root:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback

# Email Configuration
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_16_character_app_password

# JWT Secret (generate a random string)
JWT_SECRET=your_jwt_secret_key_here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Gemini API Key
GEMINI_API_KEY=AIzaSyCFr7WoNi0na8niKmBAv5OrjeXHzzoaP0M
```

## 4. Production Deployment

### For Production:
1. Update the redirect URI in Google Cloud Console
2. Update `NEXT_PUBLIC_APP_URL` in your environment variables
3. Use a secure JWT secret
4. Consider using a database instead of in-memory storage for verification codes

## 5. Testing the Flow

1. Start your development server: `npm run dev`
2. Go to `http://localhost:3000/login`
3. Click "Continue with Google"
4. Complete Google OAuth flow
5. Check your email for verification code
6. Enter the verification code
7. You should be redirected to the dashboard

## 6. Troubleshooting

### Common Issues:
1. **"redirect_uri_mismatch"**: Check that your redirect URI matches exactly in Google Cloud Console
2. **"invalid_client"**: Verify your Client ID and Client Secret
3. **Email not sending**: Check your Gmail app password and 2FA settings
4. **JWT errors**: Ensure your JWT_SECRET is set and consistent

### Debug Steps:
1. Check browser console for errors
2. Check server logs for API errors
3. Verify environment variables are loaded correctly
4. Test email sending independently

## 7. Security Considerations

1. **Never commit `.env.local` to version control**
2. **Use HTTPS in production**
3. **Implement rate limiting for verification codes**
4. **Store verification codes in a secure database**
5. **Implement proper session management**
6. **Add CSRF protection**
7. **Use secure JWT secrets**

## 8. Additional Features

You can extend this implementation with:
- Database storage for users and sessions
- Role-based access control
- Multi-factor authentication
- Session management
- Audit logging
- Rate limiting
- CSRF protection
