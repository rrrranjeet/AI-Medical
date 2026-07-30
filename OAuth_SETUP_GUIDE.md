# 🔑 OAuth Credentials Setup Guide - Step by Step

Is guide mein main Google aur GitHub OAuth credentials setup karna bataunga.

---

## 📋 Step 1: Google OAuth Credentials Setup

### 1.1 Google Cloud Console Open Karo
- Browser mein jao: **https://console.cloud.google.com/**
- Apne Google account se sign in karo
- Agar pehli baar use kar rahe ho toh "Select a project" → "New Project" click karo

### 1.2 New Project Create Karo
```
Project Name: AI Medical Diagnosis
Organization: No organization (ya apna org select karo)
```
- **Create** button click karo

### 1.3 OAuth Consent Screen Configure Karo
1. Left sidebar mein: **APIs & Services** → **OAuth consent screen**
2. User Type select karo: **External** (kyunki app public hogi)
3. **Create** click karo

### 1.4 App Information Fill Karo
```
App name: AI Medical Diagnosis
User support email: aapka-email@gmail.com
App logo: (optional, baad mein add kar sakte ho)
App domain: http://localhost:4200
Developer contact information: aapka-email@gmail.com
```
- **Save and Continue** click karo

### 1.5 Scopes Add Karo
1. **Add or Remove Scopes** click karo
2. Search karo aur select karo:
   - `email`
   - `profile` 
   - `openid`
3. **Update** click karo
4. **Save and Continue** click karo

### 1.6 Test Users Add Karo (Optional)
1. **Add Users** click karo
2. Apna email add karo: `aapka-email@gmail.com`
3. **Add** then **Save and Continue**

### 1.7 OAuth Client ID Create Karo
1. Left sidebar: **APIs & Services** → **Credentials**
2. **Create Credentials** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `AI Medical Diagnosis Web Client`

### 1.8 Authorized Redirect URIs Add Karo
**Important:** Ye exact URLs add karo:
```
URI 1: http://localhost:5000/api/auth/google/callback
URI 2: https://your-production-domain.com/api/auth/google/callback
```
- **Create** click karo

### 1.9 Credentials Copy Karo
Pop-up mein milega:
```
Your Client ID: 123456789-abc123def456.apps.googleusercontent.com
Your Client Secret: GOCSPX-xyz123abc456def
```
⚠️ **In dono ko copy karke safe jagah save karo!**

---

## 📋 Step 2: GitHub OAuth Credentials Setup

### 2.1 GitHub Developer Settings Open Karo
- Browser mein jao: **https://github.com/settings/developers**
- Ya: GitHub → Settings (top right) → Developer settings → OAuth Apps

### 2.2 New OAuth App Create Karo
- **New OAuth App** button click karo

### 2.3 Application Details Fill Karo
```
Application name: AI Medical Diagnosis
Homepage URL: http://localhost:4200
Application description: AI-powered medical diagnosis platform
Authorization callback URL: http://localhost:5000/api/auth/github/callback
```
- **Register application** click karo

### 2.4 Credentials Copy Karo
Page pe milega:
```
Client ID: Iv1.abc123xyz789
Client Secret: (Generate karna padega)
```
⚠️ **Client Secret generate karke dono ko copy karke safe jagah save karo!**

---

## 📋 Step 3: Environment Variables Add Karo

### 3.1 Project Root Directory Mein Jao
```bash
cd /Users/kundanraj/Documents/AI-medical-diagnosis
```

### 3.2 .env File Create Karo
```bash
touch .env
```

### 3.3 .env File Edit Karo
VS Code mein open karo:
```bash
code .env
```

### 3.4 Ye Content Add Karo (Apne Credentials Ke Saath)
```env
# MongoDB Connection (jo pehle se hai)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name

# JWT Secret (strong random string - minimum 32 characters)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-123456

# ============================================
# Google OAuth Credentials
# ============================================
# Step 1.9 se copy karo:
GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xyz123abc456def

# ============================================
# GitHub OAuth Credentials  
# ============================================
# Step 2.4 se copy karo:
GITHUB_CLIENT_ID=Iv1.abc123xyz789
GITHUB_CLIENT_SECRET=ghp_abc123xyz789def456ghi789

# Optional Settings
USE_PYTHON_MODEL=false
PORT=5000
```

### 3.5 File Save Karo
- **VS Code:** Cmd+S (Mac) ya Ctrl+S (Windows)
- **Terminal (nano):** Ctrl+O → Enter → Ctrl+X
- **Terminal (vim):** Esc → `:wq` → Enter

---

## 📋 Step 4: Server Restart Karo

### 4.1 Pehle Running Server Stop Karo
```bash
# Terminal mein Ctrl+C daba do
# Ya agar background mein hai toh:
kill $(lsof -t -i:5000)
```

### 4.2 Server Dobaara Start Karo
```bash
npm start
```

### 4.3 Check Karo Ki Server OAuth Ke Saath Start Hua
Terminal mein ye lines dikhne chahiye:
```
Server running on port 5000
✅ MongoDB Atlas connected successfully
```
❌ **Koi error nahi hona chahiye!**

---

## 📋 Step 5: Test Karo

### 5.1 Browser Mein Jao
```
http://localhost:4200/register
```

### 5.2 "Continue with Google" Button Click Karo
- Google login page open hoga
- Apna Google account select karo
- Agar "This app isn't verified" aaye toh:
  - **Advanced** click karo
  - **Go to AI Medical Diagnosis (unsafe)** click karo
- Permission allow karo

### 5.3 Success Check Karo
- Auto redirect hoga: `http://localhost:4200/dashboard`
- User logged in hoga
- MongoDB mein new user create ho jayega

### 5.4 Same GitHub Ke Saath Test Karo
- Logout karo
- "Continue with GitHub" button click karo
- GitHub login complete karo
- Dashboard pe redirect hona chahiye

---

## 🛠️ Common Issues & Solutions

### ❌ Issue 1: "Invalid redirect URI"
**Problem:** Google/GitHub console mein redirect URI galat hai

**Solution:** 
- Google Console → Credentials → OAuth 2.0 Client IDs → Edit
- Authorized redirect URIs check karo:
  - `http://localhost:5000/api/auth/google/callback`
- GitHub → Settings → Developer settings → OAuth Apps → Edit
- Authorization callback URL check karo:
  - `http://localhost:5000/api/auth/github/callback`

### ❌ Issue 2: "Access blocked: Authorization Error"
**Problem:** OAuth consent screen "Testing" mode mein hai

**Solution:**
- Google Console → OAuth consent screen
- "Publishing status" section mein
- **Publish App** button click karo
- Ya "Test users" section mein apna email add karo

### ❌ Issue 3: "Error: listen EADDRINUSE: address already in use :::5000"
**Problem:** Port 5000 already use mein hai

**Solution:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9
# Then restart
npm start
```

### ❌ Issue 4: "Cannot GET /api/auth/google/callback"
**Problem:** Server restart nahi hua ya .env file load nahi hui

**Solution:**
```bash
# Server stop karo
Ctrl+C

# .env file check karo
cat .env

# Server restart karo
npm start
```

### ❌ Issue 5: MongoDB Connection Error
**Problem:** MongoDB URI galat hai ya MongoDB down hai

**Solution:**
- `.env` file mein `MONGODB_URI` check karo
- MongoDB Atlas pe check karo ki IP whitelist mein hai
- Local MongoDB install karo agar Atlas use nahi kar rahe

---

## 🚀 Production Deployment Ke Liye

### Google OAuth Production Setup
1. Google Console → Credentials → OAuth 2.0 Client IDs → Edit
2. Authorized redirect URIs update karo:
   - `https://yourdomain.com/api/auth/google/callback`
3. **Save** click karo

### GitHub OAuth Production Setup
1. GitHub → Settings → Developer settings → OAuth Apps → Edit
2. Update karo:
   - Homepage URL: `https://yourdomain.com`
   - Authorization callback URL: `https://yourdomain.com/api/auth/github/callback`
3. **Update application** click karo

### Environment Variables Production Ke Liye
```env
# Production .env
MONGODB_URI=mongodb+srv://prod-user:prod-pass@cluster.mongodb.net/prod-db
JWT_SECRET=very-strong-random-secret-key-min-32-chars-long

GOOGLE_CLIENT_ID=production-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=production-google-client-secret

GITHUB_CLIENT_ID=production-github-client-id
GITHUB_CLIENT_SECRET=production-github-client-secret

# Frontend API URL (agar alag domain pe hai)
# client/src/app/services/auth.service.ts mein update karo:
# private readonly API_URL = 'https://yourdomain.com/api';
```

---

## ✅ Checklist

- [ ] Google Cloud Console pe project create kiya
- [ ] OAuth consent screen configure kiya
- [ ] OAuth client ID create kiya
- [ ] Redirect URIs add kiye
- [ ] Client ID aur Client Secret copy kiye
- [ ] GitHub OAuth App create kiya
- [ ] GitHub Client ID aur Client Secret copy kiye
- [ ] `.env` file create kiya
- [ ] Sab credentials `.env` mein add kiye
- [ ] Server restart kiya
- [ ] Google login test kiya
- [ ] GitHub login test kiya
- [ ] Dashboard redirect check kiya

---

## 📞 Help

Agar koi bhi issue aaye toh:
1. Browser console check karo (F12 → Console)
2. Terminal mein server logs check karo
3. `.env` file mein credentials sahi hai ya check karo
4. Google/GitHub console mein settings check karo

**Koi bhi problem ho toh batao bhai!** 🚀
