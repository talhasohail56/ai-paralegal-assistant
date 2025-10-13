# 🗄️ Supabase Database Setup Guide

## Your Supabase Connection String
```
postgresql://postgres:[YOUR-PASSWORD]@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres
```

## Step 1: Get Your Supabase Password

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **Settings** → **Database**
4. Find the **Connection string** section
5. Copy the password from the connection string (replace `[YOUR-PASSWORD]` with the actual password)

## Step 2: Update Your Environment Variables

### For Local Development (.env.local):
```bash
# Replace [YOUR-PASSWORD] with your actual Supabase password
DATABASE_URL="postgresql://postgres:YOUR_ACTUAL_PASSWORD@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"

# Other environment variables
JWT_SECRET="your_strong_jwt_secret_here"
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your_email@gmail.com"
EMAIL_PASS="your_app_password"
GEMINI_API_KEY="your_gemini_api_key"
```

### For Vercel Deployment:
Add the same `DATABASE_URL` in your Vercel project settings.

## Step 3: Generate Prisma Client and Push Schema

Run these commands to set up your database:

```bash
# Generate Prisma client
npx prisma generate

# Push the schema to your Supabase database
npx prisma db push

# (Optional) View your data in Prisma Studio
npx prisma studio
```

## Step 4: Verify Database Connection

Create a test API route to verify the connection:

```typescript
// app/api/test-db/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    // Test database connection
    await prisma.$connect();
    
    // Test a simple query
    const userCount = await prisma.user.count();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connected successfully',
      userCount: userCount
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json(
      { error: 'Database connection failed', details: error.message },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
```

## Step 5: Supabase Dashboard Features

### Database Tables
After running `npx prisma db push`, you should see these tables in your Supabase dashboard:
- `users` - User accounts
- `email_verifications` - OTP verification records
- `email_cache` - Email caching for deduplication

### Row Level Security (RLS)
Supabase enables RLS by default. For your application, you can either:

**Option 1: Disable RLS (Simpler for this app)**
```sql
-- Run this in Supabase SQL Editor
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE email_verifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE email_cache DISABLE ROW LEVEL SECURITY;
```

**Option 2: Configure RLS (More secure)**
```sql
-- Enable RLS but allow all operations for now
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_cache ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust as needed)
CREATE POLICY "Allow all operations on users" ON users FOR ALL USING (true);
CREATE POLICY "Allow all operations on email_verifications" ON email_verifications FOR ALL USING (true);
CREATE POLICY "Allow all operations on email_cache" ON email_cache FOR ALL USING (true);
```

## Step 6: Test Your Setup

1. **Test Database Connection:**
   ```bash
   curl http://localhost:3000/api/test-db
   ```

2. **Test User Registration:**
   - Go to `/register`
   - Try registering a new user
   - Check if the user appears in Supabase dashboard

3. **Test Email Verification:**
   - Complete the OTP verification process
   - Verify the user is marked as verified in the database

## Step 7: Production Deployment

### Vercel Environment Variables
Add these in your Vercel project settings:

```bash
DATABASE_URL="postgresql://postgres:YOUR_ACTUAL_PASSWORD@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"
JWT_SECRET="your_production_jwt_secret"
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your_email@gmail.com"
EMAIL_PASS="your_app_password"
GEMINI_API_KEY="your_gemini_api_key"
```

### Post-Deployment Database Setup
After deploying to Vercel, run the database migration:

```bash
# This will create tables in your production database
npx prisma db push
```

## Troubleshooting

### Common Issues:

1. **Connection Refused:**
   - Check if your Supabase project is active
   - Verify the connection string is correct
   - Ensure your IP is not blocked (Supabase allows all IPs by default)

2. **Authentication Failed:**
   - Double-check your password in the connection string
   - Make sure you're using the correct database user

3. **Schema Sync Issues:**
   - Run `npx prisma generate` after schema changes
   - Use `npx prisma db push` to sync schema changes

4. **RLS Issues:**
   - If you get permission errors, disable RLS as shown above
   - Or configure proper RLS policies

### Useful Commands:

```bash
# Reset database (WARNING: This deletes all data)
npx prisma db push --force-reset

# View database in browser
npx prisma studio

# Generate new Prisma client
npx prisma generate

# Check database status
npx prisma db pull
```

## Security Best Practices

1. **Environment Variables:**
   - Never commit `.env` files to Git
   - Use strong, unique passwords
   - Rotate secrets regularly

2. **Database Security:**
   - Enable RLS for production
   - Use connection pooling
   - Regular backups

3. **API Security:**
   - Validate all inputs
   - Use HTTPS only
   - Implement rate limiting

## Monitoring

### Supabase Dashboard:
- Monitor database performance
- Check connection logs
- View query performance
- Set up alerts

### Application Monitoring:
- Monitor API response times
- Track database query performance
- Set up error tracking

Your Supabase database is now ready for your AI Paralegal Assistant! 🚀
