# 🧪 Testing Google OAuth Flow

## **Step-by-Step Test Process:**

### **1. Test OAuth Initiation**
```bash
curl -X POST http://localhost:3000/api/auth/google \
  -H "Content-Type: application/json" \
  -d '{"action":"initiate"}'
```
**Expected Result**: Returns Google OAuth URL

### **2. Test Manual OAuth Flow**
1. **Visit**: `http://localhost:3000/login`
2. **Click**: "Continue with Google"
3. **Expected**: Redirects to Google OAuth consent screen
4. **Authorize**: The application
5. **Expected**: Redirects back to `/dashboard`

### **3. Test Authentication State**
```bash
# Test verify endpoint (should fail without token)
curl -s http://localhost:3000/api/auth/verify

# Test protected route (should redirect to login)
curl -s http://localhost:3000/dashboard
```

### **4. Debug Steps if Not Working**

#### **Check Browser Console:**
- Open Developer Tools (F12)
- Go to Console tab
- Look for any JavaScript errors

#### **Check Network Tab:**
- Go to Network tab in Developer Tools
- Click "Continue with Google"
- Check if the request to `/api/auth/google` is successful
- Check if the redirect to Google OAuth is working

#### **Check Cookies:**
- Go to Application tab in Developer Tools
- Check Cookies for `localhost:3000`
- Look for `auth_token` cookie after successful OAuth

### **5. Common Issues & Solutions**

#### **Issue: "Continue with Google" button not working**
- **Check**: Browser console for JavaScript errors
- **Solution**: Ensure all dependencies are installed

#### **Issue: Google OAuth redirect not working**
- **Check**: Google Cloud Console redirect URI settings
- **Solution**: Ensure redirect URI is exactly: `http://localhost:3000/api/auth/google/callback`

#### **Issue: Dashboard not loading after OAuth**
- **Check**: Network tab for failed requests
- **Check**: Cookies for `auth_token`
- **Solution**: Clear browser cache and try again

### **6. Manual OAuth Test**

If the button isn't working, you can test manually:

1. **Get OAuth URL**:
   ```bash
   curl -X POST http://localhost:3000/api/auth/google \
     -H "Content-Type: application/json" \
     -d '{"action":"initiate"}' | jq -r '.authUrl'
   ```

2. **Copy the URL** and paste it in your browser

3. **Complete OAuth flow** on Google

4. **Check if you're redirected** to `/dashboard`

### **7. Expected Behavior**

✅ **Working Flow**:
1. Click "Continue with Google" → Redirects to Google
2. Authorize app → Redirects back to callback
3. Callback processes token → Redirects to `/dashboard`
4. Dashboard loads with user authenticated

❌ **Not Working**:
1. Button doesn't respond → JavaScript error
2. Google OAuth fails → Redirect URI mismatch
3. Dashboard doesn't load → Token not set properly
4. Infinite redirect loop → Middleware issue

## **Current Status**: ✅ **READY FOR TESTING**

The authentication system is properly configured. Test the flow by visiting `http://localhost:3000/login` and clicking "Continue with Google".
