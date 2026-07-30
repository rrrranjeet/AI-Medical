# 🔧 Google OAuth Error Fix - "invalid_client"

## ❌ Error:
```
The OAuth client was not found.
Error 401: invalid_client.
```

## 🔍 Problem:
Google Cloud Console mein OAuth Client ID delete ho gaya hai ya invalid hai.

## ✅ Solution - Step by Step:

### Step 1: Google Cloud Console Open Karo
**URL:** https://console.cloud.google.com/apis/credentials

### Step 2: Project Select Karo
1. Top bar mein project selector se "AI Medical Diagnosis" select karo
2. Agar project nahi dikhta toh "New Project" create karo

### Step 3: OAuth 2.0 Client ID Check Karo
1. Left sidebar: **APIs & Services** → **Credentials**
2. **OAuth 2.0 Client IDs** section check karo
3. Dekho koi "Web client" hai ya nahi

### Step 4: Agar Client ID Delete Ho Gaya Hai - Naya Create Karo

**4.1 OAuth Consent Screen Configure Karo:**
1. Left sidebar: **OAuth consent screen**
2. User Type: **External** select karo
3. **Create** click karo

**4.2 App Information Fill Karo:**
```
App name: AI Medical Diagnosis
User support email: tumhara-email@gmail.com
App logo: (optional)
App domain: http://localhost:4200
Developer contact information: tumhara-email@gmail.com
```
- **Save and Continue** click karo

**4.3 Scopes Add Karo:**
1. **Add or Remove Scopes** click karo
2. Select karo:
   - `email`
   - `profile`
   - `openid`
3. **Update** click karo
4. **Save and Continue** click karo

**4.4 Test Users Add Karo:**
1. **Add Users** click karo
2. Apna email add karo: `tumhara-email@gmail.com`
3. **Add** then **Save and Continue**

**4.5 OAuth Client ID Create Karo:**
1. **Credentials** tab pe jao
2. **Create Credentials** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `AI Medical Diagnosis Web Client`

**4.6 Authorized Redirect URIs Add Karo:**
```
URI 1: http://localhost:5000/api/auth/google/callback
URI 2: https://your-production-domain.com/api/auth/google/callback (optional)
```
- **Create** click karo

**4.7 Credentials Copy Karo:**
Pop-up mein milega:
```
Your Client ID: 123456789-abc123def456.apps.googleusercontent.com
Your Client Secret: GOCSPX-xyz123abc456def
```
⚠️ **Dono ko copy karke safe jagah save karo!**

### Step 5: .env File Update Karo

Terminal mein:
```bash
code .env
```

**Old credentials hatao, naye add karo:**
```env
# Google OAuth Credentials (NEW)
GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xyz123abc456def
```

### Step 6: Server Restart Karo

```bash
# Server stop karo
kill $(lsof -t -i:5000)

# Server start karo
npm start
```

### Step 7: Test Karo

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}" http://localhost:5000/api/auth/google
```

**Expected Output:**
```
302 https://accounts.google.com/o/oauth2/v2/auth?...&client_id=123456789-abc123def456.apps.googleusercontent.com
```

### Step 8: Browser Mein Test Karo

1. http://localhost:4200/register pe jao
2. "Continue with Google" click karo
3. Ab sahi se kaam karna chahiye!

---

## 🚨 Common Issues:

### Issue 1: "This app isn't verified"
**Solution:**
- **Advanced** click karo
- **Go to AI Medical Diagnosis (unsafe)** click karo
- Ya phir OAuth consent screen pe **"Publish App"** karo

### Issue 2: "Access blocked: Authorization Error"
**Solution:**
- OAuth consent screen → Test users → Apna email add karo

### Issue 3: "Redirect URI mismatch"
**Solution:**
- Credentials → OAuth 2.0 Client ID → Edit
- Authorized redirect URIs check karo
- `http://localhost:5000/api/auth/google/callback` hona chahiye

---

## ✅ Quick Checklist:

- [ ] Google Cloud Console open kiya
- [ ] Project select kiya / create kiya
- [ ] OAuth consent screen configure kiya
- [ ] OAuth 2.0 Client ID create kiya
- [ ] Redirect URI: `http://localhost:5000/api/auth/google/callback`
- [ ] Client ID copy kiya
- [ ] Client Secret copy kiya
- [ ] .env file update kiya
- [ ] Server restart kiya
- [ ] curl test kiya
- [ ] Browser mein test kiya

---

**Bhai, yeh steps follow karke fix ho jayega!** 🚀

Agar phir bhi issue aaye toh batao!
