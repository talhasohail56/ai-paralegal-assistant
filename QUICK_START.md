# 🚀 Quick Start Guide - AI Paralegal Assistant

## Your Supabase Connection String
```
postgresql://postgres:[YOUR-PASSWORD]@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres
```

## Step 1: Get Your Supabase Password

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **Settings** → **Database**
4. Copy the password from the connection string

## Step 2: Update .env.local

Replace `[YOUR-PASSWORD]` with your actual password:

```bash
DATABASE_URL="postgresql://postgres:YOUR_ACTUAL_PASSWORD@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"
JWT_SECRET="your_strong_jwt_secret_here"
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your_email@gmail.com"
EMAIL_PASS="your_app_password"
GEMINI_API_KEY="your_gemini_api_key"
```

## Step 3: Setup Database

Run the automated setup script:

```bash
npm run setup-db
```

This will:
- Generate Prisma client
- Push schema to Supabase
- Test database connection

## Step 4: Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see your application!

## Step 5: Test Your Application

1. **Register a new user** at `/register`
2. **Verify email** with the OTP sent to your email
3. **Login** and access the dashboard
4. **Test AI chat** functionality

## Step 6: Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables (same as .env.local)
   - Deploy!

## Troubleshooting

### Database Connection Issues:
```bash
# Test database connection
curl http://localhost:3000/api/test-db

# Reset database (WARNING: deletes all data)
npm run db:push -- --force-reset
```

### Common Commands:
```bash
# View database in browser
npm run db:studio

# Generate Prisma client
npm run db:generate

# Push schema changes
npm run db:push
```

## Your Application Features

✅ **Modern Landing Page** with animated globe
✅ **User Authentication** with email verification
✅ **Google OAuth** integration
✅ **AI Chat Assistant** with Gemini
✅ **Responsive Design** for all devices
✅ **Dark Theme** with glass morphism
✅ **Database Integration** with Supabase

## Support

- **Setup Issues:** Check `SUPABASE_SETUP.md`
- **Deployment:** See `DEPLOYMENT_GUIDE.md`
- **Database:** Use `npm run db:studio` to view data

Your AI Paralegal Assistant is ready to go! 🎉
