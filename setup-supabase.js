#!/usr/bin/env node

/**
 * Supabase Database Setup Script
 * Run this script to set up your Supabase database for the AI Paralegal Assistant
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Supabase database for AI Paralegal Assistant...\n');

// Check if .env.local exists
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env.local file not found!');
  console.log('Please create a .env.local file with your environment variables.');
  console.log('See SUPABASE_SETUP.md for details.\n');
  process.exit(1);
}

// Read .env.local to check for DATABASE_URL
const envContent = fs.readFileSync(envPath, 'utf8');
if (!envContent.includes('DATABASE_URL=')) {
  console.log('❌ DATABASE_URL not found in .env.local!');
  console.log('Please add your Supabase connection string to .env.local');
  console.log('Example: DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"\n');
  process.exit(1);
}

try {
  console.log('📦 Generating Prisma client...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('✅ Prisma client generated successfully!\n');

  console.log('🗄️ Pushing schema to Supabase database...');
  execSync('npx prisma db push', { stdio: 'inherit' });
  console.log('✅ Database schema pushed successfully!\n');

  console.log('🧪 Testing database connection...');
  execSync('npx prisma db pull', { stdio: 'inherit' });
  console.log('✅ Database connection test successful!\n');

  console.log('🎉 Supabase setup completed successfully!');
  console.log('\nNext steps:');
  console.log('1. Test your application: npm run dev');
  console.log('2. Visit http://localhost:3000 to see your app');
  console.log('3. Try registering a new user to test the database');
  console.log('4. Check your Supabase dashboard to see the created tables');
  console.log('\nFor deployment to Vercel, see DEPLOYMENT_GUIDE.md');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  console.log('\nTroubleshooting:');
  console.log('1. Check your DATABASE_URL in .env.local');
  console.log('2. Ensure your Supabase project is active');
  console.log('3. Verify your database password is correct');
  console.log('4. Check your internet connection');
  process.exit(1);
}
