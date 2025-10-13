# 🔧 Supabase Connection Troubleshooting

## Current Issue: Can't reach database server

**Error:** `P1001: Can't reach database server at db.zhjmazytzhcsqufoijow.supabase.co:5432`

## Possible Causes & Solutions:

### 1. **Supabase Project Status**
- **Check:** Go to [Supabase Dashboard](https://supabase.com/dashboard)
- **Verify:** Your project is active and not paused
- **Action:** If paused, resume the project

### 2. **Connection String Format**
Your current connection string:
```
postgresql://postgres:Strongchampion123!@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres
```

**Try these variations:**

**Option A: URL Encoded Password**
```bash
DATABASE_URL="postgresql://postgres:Strongchampion123%21@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"
```

**Option B: Different Port**
```bash
DATABASE_URL="postgresql://postgres:Strongchampion123!@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres?sslmode=require"
```

**Option C: With SSL**
```bash
DATABASE_URL="postgresql://postgres:Strongchampion123!@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres?sslmode=require"
```

### 3. **Network/Firewall Issues**
- **Check:** Your internet connection
- **Try:** Different network (mobile hotspot)
- **Verify:** No corporate firewall blocking the connection

### 4. **Supabase Database Settings**
- **Check:** Database → Settings → Connection Pooling
- **Verify:** Connection pooling is enabled
- **Try:** Direct connection instead of pooled

### 5. **Password Special Characters**
The password `Strongchampion123!` contains special characters that might need URL encoding:
- `!` should be encoded as `%21`

## Quick Fix Commands:

### Try URL Encoded Password:
```bash
# Update .env file
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:Strongchampion123%21@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"
EOF

# Test connection
npx prisma db push
```

### Try with SSL:
```bash
# Update .env file
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:Strongchampion123%21@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres?sslmode=require"
EOF

# Test connection
npx prisma db push
```

## Alternative: Get Fresh Connection String

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **Settings** → **Database**
4. Copy the **Connection string** (URI format)
5. Replace `[YOUR-PASSWORD]` with `Strongchampion123!`
6. Update your `.env` file

## Test Connection Manually:

```bash
# Test with psql (if installed)
psql "postgresql://postgres:Strongchampion123!@db.zhjmazytzhcsqufoijow.supabase.co:5432/postgres"

# Or test with curl
curl -v telnet://db.zhjmazytzhcsqufoijow.supabase.co:5432
```

## Next Steps:

1. **Try the URL encoded password first**
2. **Check Supabase project status**
3. **Verify connection string from dashboard**
4. **Test with different network if needed**

Let me know which solution works for you!
