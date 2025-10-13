# 🗄️ Local PostgreSQL Setup (Backup Option)

## Quick Local Database Setup

If Supabase continues to have issues, you can use a local PostgreSQL database for development.

### Step 1: Install PostgreSQL

```bash
# Install PostgreSQL using Homebrew
brew install postgresql

# Start PostgreSQL service
brew services start postgresql

# Create a database for your project
createdb ai_paralegal
```

### Step 2: Update Environment

```bash
# Update your .env file
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres@localhost:5432/ai_paralegal"
EOF
```

### Step 3: Test Connection

```bash
# Test the database connection
npx prisma db push

# Generate Prisma client
npx prisma generate
```

### Step 4: Start Application

```bash
# Start your development server
npm run dev
```

## Alternative: Use SQLite (Simplest)

If you want to get started quickly without PostgreSQL:

### Step 1: Update Prisma Schema

```bash
# Update prisma/schema.prisma
cat > prisma/schema.prisma << 'EOF'
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String?
  name      String?
  isVerified Boolean @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model EmailVerification {
  id        String   @id @default(cuid())
  email     String
  otp       String
  expiresAt DateTime
  isUsed    Boolean  @default(false)
  createdAt DateTime @default(now())

  @@map("email_verifications")
}

model EmailCache {
  id        String   @id @default(cuid())
  email     String
  type      String   // 'otp', 'welcome', 'notification', etc.
  subject   String
  content   String   // Store email content hash for deduplication
  sentAt    DateTime @default(now())
  expiresAt DateTime // Cache expiration time

  @@map("email_cache")
}
EOF
```

### Step 2: Update Environment

```bash
# Update your .env file
cat > .env << 'EOF'
DATABASE_URL="file:./dev.db"
EOF
```

### Step 3: Test Connection

```bash
# Test the database connection
npx prisma db push

# Generate Prisma client
npx prisma generate
```

## Commands Reference

```bash
# Install PostgreSQL
brew install postgresql

# Start PostgreSQL
brew services start postgresql

# Stop PostgreSQL
brew services stop postgresql

# Create database
createdb ai_paralegal

# Connect to database
psql ai_paralegal

# List databases
psql -l

# Drop database (if needed)
dropdb ai_paralegal
```

## Troubleshooting

### PostgreSQL Issues:
```bash
# Check if PostgreSQL is running
brew services list | grep postgresql

# Restart PostgreSQL
brew services restart postgresql

# Check PostgreSQL version
postgres --version
```

### Connection Issues:
```bash
# Test connection
psql "postgresql://postgres@localhost:5432/ai_paralegal"

# Check if database exists
psql -l | grep ai_paralegal
```

This local setup will get your application running quickly while you resolve the Supabase issues!
