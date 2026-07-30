# 🔧 GitHub OAuth Setup - Complete Step-by-Step Guide

## Step 1: GitHub Developer Settings Open Karo

**Direct URL:** https://github.com/settings/developers

**Ya phir manual navigation:**
1. GitHub.com pe login karo
2. Top right corner mein profile photo click karo
3. **Settings** select karo
4. Left sidebar mein sabse neeche **Developer settings** click karo
5. **OAuth Apps** select karo

## Step 2: New OAuth App Create Karo

1. Page ke top right mein **"New OAuth App"** button click karo (green button)

## Step 3: Application Details Fill Karo

**Form fields mein yeh enter karo:**

```
Application name: AI Medical Diagnosis
Homepage URL: http://localhost:4200
Application description: AI-powered medical diagnosis platform with social login
Authorization callback URL: http://localhost:5000/api/auth/github/callback
```

⚠️ **IMPORTANT:** Authorization callback URL exact hona chahiye:
```
http://localhost:5000/api/auth/github/callback
```

## Step 4: Register Application

- **"Register application"** button click karo

## Step 5: Client ID Copy Karo

Page pe ab yeh dikhna chahiye:
```
Client ID: Iv1.xxxxxxxxxxxxxxxx
```

**Isko copy karo** (Ctrl+C / Cmd+C)

## Step 6: Client Secret Generate Karo

1. Page ke neeche **"Generate a new client secret"** button click karo
2. GitHub password maangega - enter karo
3. Client Secret generate ho jayega

## Step 7: Client Secret Copy Karo

```
Client Secret: ghp_xxxxxxxxxxxxxxxx
```

**Isko bhi copy karo** (Ctrl+C / Cmd+C)

⚠️ **WARNING:** Client Secret sirf ek baar dikhayega! Page refresh hone ke baad nahi dikhega. Isliye abhi copy karo!

## Step 8: .env File Update Karo

Terminal mein:
```bash
# .env file open karo
nano .env
```

Ya VS Code mein:
```bash
code .env
```

**Add karo:**
```env
# GitHub OAuth Credentials
GITHUB_CLIENT_ID=Iv1.tumhara-client-id
GITHUB_CLIENT_SECRET=ghp.tumhara-client-secret
```

**Example:**
```env
GITHUB_CLIENT_ID=Iv1.abc123def456ghi789
GITHUB_CLIENT_SECRET=ghp_xyz789abc123def456ghi789jkl012
```

## Step 9: Server Restart Karo

```bash
# Server stop karo (agar running hai)
Ctrl+C

# Server start karo
npm start
```

## Step 10: Test Karo

Terminal mein:
```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}" http://localhost:5000/api/auth/github
```

**Expected Output:**
```
302 https://github.com/login/oauth/authorize?response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A5000%2Fapi%2Fauth%2Fgithub%2Fcallback&scope=user%3Aemail&client_id=Iv1.tumhara-actual-client-id
```

Agar `client_id=Iv1.xxx` (actual ID) dikh raha hai, toh sahi hai!

## Step 11: Browser Mein Test Karo

1. Browser mein jao: http://localhost:4200/register
2. "Continue with GitHub" button click karo
3. GitHub login page open hoga
4. Apna GitHub account se login karo
5. Authorization allow karo
6. Auto redirect hoga dashboard pe

---

## 🎯 Quick Checklist:

- [ ] GitHub Developer Settings open kiya (https://github.com/settings/developers)
- [ ] New OAuth App create kiya
- [ ] Application name: AI Medical Diagnosis
- [ ] Homepage URL: http://localhost:4200
- [ ] Callback URL: http://localhost:5000/api/auth/github/callback
- [ ] Client ID copy kiya
- [ ] Client Secret generate kiya
- [ ] Client Secret copy kiya
- [ ] .env file update kiya
- [ ] Server restart kiya
- [ ] curl test kiya
- [ ] Browser mein test kiya

---

## 🚨 Common Issues:

### Issue 1: "Bad credentials" error
**Solution:** Client ID ya Client Secret galat hai. Dobara check karo.

### Issue 2: "Redirect URI mismatch" error
**Solution:** GitHub OAuth App settings mein callback URL check karo. Exact hona chahiye:
```
http://localhost:5000/api/auth/github/callback
```

### Issue 3: Server restart ke baad bhi old client_id dikh raha hai
**Solution:** 
```bash
# Server properly stop karo
kill $(lsof -t -i:5000)

# Dobara start karo
npm start
```

---

## 📞 Need Help?

Agar koi bhi issue aaye toh:
1. Terminal mein server logs check karo
2. .env file mein credentials sahi hai ya check karo
3. GitHub OAuth App settings verify karo

**Bhai, yeh steps follow karke kar lo. Agar koi problem aaye toh batao!** 🚀
