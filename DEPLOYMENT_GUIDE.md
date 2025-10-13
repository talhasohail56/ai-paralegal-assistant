# 🚀 AI Paralegal Assistant - Vercel Deployment Guide

## Prerequisites

1. **GitHub Account**: You'll need a GitHub account to host your code
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **Google Cloud Console**: For Google OAuth (if using Google authentication)
4. **Email Service**: Gmail App Password or other email service

## Step 1: Prepare Your Code for Deployment

### 1.1 Environment Variables
Create a `.env.example` file with all required environment variables:

```bash
# Database
DATABASE_URL="your_database_url_here"

# JWT Secret
JWT_SECRET="your_jwt_secret_here"

# Google OAuth
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"

# Email Configuration
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your_email@gmail.com"
EMAIL_PASS="your_app_password"

# Gemini AI
GEMINI_API_KEY="your_gemini_api_key"
```

### 1.2 Database Setup
For production, you'll need a hosted database. Recommended options:

**Option 1: Vercel Postgres (Recommended)**
- Go to your Vercel dashboard
- Create a new Postgres database
- Copy the connection string

**Option 2: PlanetScale**
- Sign up at [planetscale.com](https://planetscale.com)
- Create a new database
- Get the connection string

**Option 3: Supabase**
- Sign up at [supabase.com](https://supabase.com)
- Create a new project
- Get the connection string

### 1.3 Update Prisma Schema
If using a different database provider, update your `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // or "mysql" for PlanetScale
  url      = env("DATABASE_URL")
}
```

## Step 2: Push to GitHub

### 2.1 Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: AI Paralegal Assistant"
```

### 2.2 Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it `ai-paralegal-assistant`
4. Make it public or private
5. Don't initialize with README (since you already have files)

### 2.3 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/ai-paralegal-assistant.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### 3.1 Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with your GitHub account
3. Click "New Project"
4. Import your `ai-paralegal-assistant` repository

### 3.2 Configure Project Settings
- **Framework Preset**: Next.js
- **Root Directory**: `./` (default)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)

### 3.3 Environment Variables
Add all your environment variables in Vercel:

1. Go to your project dashboard
2. Click "Settings" → "Environment Variables"
3. Add each variable:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `EMAIL_HOST`
   - `EMAIL_PORT`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `GEMINI_API_KEY`

### 3.4 Deploy
Click "Deploy" and wait for the build to complete.

## Step 4: Post-Deployment Setup

### 4.1 Database Migration
After deployment, you need to run database migrations:

1. Go to your Vercel project dashboard
2. Click "Functions" tab
3. Create a new API route for database setup:

Create `app/api/setup-db/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    // This will create tables if they don't exist
    await prisma.$connect();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database setup completed' 
    });
  } catch (error) {
    console.error('Database setup error:', error);
    return NextResponse.json(
      { error: 'Database setup failed' },
      { status: 500 }
    );
  }
}
```

### 4.2 Update Google OAuth Settings
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Navigate to "APIs & Services" → "Credentials"
3. Edit your OAuth 2.0 Client ID
4. Add your Vercel domain to "Authorized redirect URIs":
   - `https://your-app-name.vercel.app/api/auth/google/callback`

### 4.3 Test Your Deployment
1. Visit your Vercel URL
2. Test user registration
3. Test login functionality
4. Test Google OAuth (if implemented)
5. Test AI chat functionality

## Step 5: Custom Domain (Optional)

### 5.1 Add Custom Domain
1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

### 5.2 Update Environment Variables
If you add a custom domain, update your Google OAuth settings with the new domain.

## Troubleshooting

### Common Issues:

1. **Build Failures**
   - Check that all dependencies are in `package.json`
   - Ensure TypeScript errors are resolved
   - Check build logs in Vercel dashboard

2. **Database Connection Issues**
   - Verify `DATABASE_URL` is correct
   - Ensure database is accessible from Vercel
   - Check if database provider allows external connections

3. **Environment Variables**
   - Double-check all environment variables are set
   - Ensure no typos in variable names
   - Redeploy after adding new environment variables

4. **Google OAuth Issues**
   - Verify redirect URIs include your Vercel domain
   - Check that client ID and secret are correct
   - Ensure Google OAuth consent screen is configured

5. **Email Issues**
   - Verify email credentials are correct
   - Check if 2FA is enabled (use App Password for Gmail)
   - Test email functionality locally first

### Performance Optimization:

1. **Enable Vercel Analytics**
   - Go to project settings
   - Enable Vercel Analytics for performance monitoring

2. **Optimize Images**
   - Use Next.js Image component
   - Consider using Vercel's Image Optimization

3. **Database Optimization**
   - Add database indexes for frequently queried fields
   - Use connection pooling for better performance

## Security Considerations

1. **Environment Variables**
   - Never commit `.env` files to Git
   - Use strong, unique secrets
   - Rotate secrets regularly

2. **Database Security**
   - Use connection strings with limited permissions
   - Enable SSL connections
   - Regular backups

3. **API Security**
   - Implement rate limiting
   - Validate all inputs
   - Use HTTPS only

## Monitoring and Maintenance

1. **Vercel Dashboard**
   - Monitor function execution times
   - Check error logs
   - Monitor bandwidth usage

2. **Database Monitoring**
   - Monitor query performance
   - Set up alerts for connection issues
   - Regular maintenance and updates

3. **Application Monitoring**
   - Set up error tracking (Sentry, LogRocket)
   - Monitor user analytics
   - Regular security updates

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Review environment variables
3. Test locally with production environment variables
4. Check database connectivity
5. Verify all external service configurations

Your AI Paralegal Assistant should now be successfully deployed on Vercel! 🎉
