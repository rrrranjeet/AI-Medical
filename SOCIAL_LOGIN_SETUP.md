# Social Login Setup Guide

This guide explains how to configure Google and GitHub OAuth for the AI Medical Diagnosis application.

## Overview

The application supports social login through:
- **Google OAuth** - Login with Google account
- **GitHub OAuth** - Login with GitHub account

## Current Implementation Status

✅ **Backend (server.js)**: Fully implemented with Passport.js
- Google OAuth Strategy
- GitHub OAuth Strategy
- User creation and linking logic
- JWT token generation

✅ **Frontend**: 
- Register page has social login buttons
- Login page has social login buttons
- Auth callback component handles OAuth response
- Auth service methods for initiating OAuth flow

⏳ **Configuration Needed**: OAuth credentials in `.env` file

## Step-by-Step Setup

### 1. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Configure consent screen:
   - User Type: External
   - App name: AI Medical Diagnosis
   - User support email: your-email@example.com
   - Developer contact: your-email@example.com
6. Create OAuth client ID:
   - Application type: Web application
   - Name: AI Medical Diagnosis Web Client
   - Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
7. Copy the **Client ID** and **Client Secret**

### 2. GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in the details:
   - Application name: AI Medical Diagnosis
   - Homepage URL: `http://localhost:4200`
   - Authorization callback URL: `http://localhost:5000/api/auth/github/callback`
4. Click **Register application**
5. Copy the **Client ID** and **Client Secret**

### 3. Environment Variables

Create or update your `.env` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name

# JWT Secret (generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# GitHub OAuth Credentials
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Optional: Enable Python AI Model
USE_PYTHON_MODEL=false
```

### 4. How It Works

#### Login Flow:
1. User clicks "Continue with Google/GitHub" button
2. Frontend redirects to backend OAuth endpoint (`/api/auth/google` or `/api/auth/github`)
3. Backend redirects to provider's OAuth page
4. User authenticates with provider
5. Provider redirects back to backend callback URL
6. Backend:
   - Receives user profile from provider
   - Checks if user exists by provider ID
   - If not, checks if user exists by email
   - Creates new user or links existing user
   - Generates JWT token
7. Backend redirects to frontend with token and user data
8. Frontend auth callback component stores token and user data
9. User is logged in and redirected to dashboard

#### User Data Structure:
When a user logs in via OAuth, the following data is stored:
- `googleId` or `githubId`: Provider's unique ID
- `email`: From provider profile
- `name`: From provider profile
- `provider`: 'google' or 'github'
- `password`: null (OAuth users don't need passwords)
- `age`: 18 (default, can be updated in profile)
- `gender`: 'other' (default, can be updated in profile)

## Testing

1. Start the backend server:
   ```bash
   npm start
   # or
   node server.js
   ```

2. Start the frontend (in another terminal):
   ```bash
   cd client
   ng serve
   ```

3. Open browser to `http://localhost:4200/register` or `http://localhost:4200/login`

4. Click on "Continue with Google" or "Continue with GitHub"

5. Complete OAuth flow with your provider account

6. You should be redirected to the dashboard after successful login

## Troubleshooting

### Common Issues:

1. **"Invalid redirect URI" error**
   - Make sure redirect URIs in Google/GitHub console match exactly
   - Check for trailing slashes and http vs https

2. **"User already exists" error**
   - If a user with the same email already exists, the OAuth account will be linked
   - This is handled automatically by the backend

3. **Token not received**
   - Check browser console for errors
   - Verify JWT_SECRET is set in .env
   - Check backend logs for errors

4. **CORS errors**
   - Ensure frontend URL (localhost:4200) is allowed in backend CORS settings
   - Check that callback URLs use the correct port (5000 for backend)

## Security Notes

- Never commit `.env` file to version control
- Use strong, random JWT secrets in production
- Keep OAuth client secrets secure
- Use HTTPS in production for all OAuth redirects
- Review and restrict OAuth scopes to minimum required

## Production Deployment

When deploying to production:

1. Update callback URLs to use HTTPS and production domain:
   - `https://yourdomain.com/api/auth/google/callback`
   - `https://yourdomain.com/api/auth/github/callback`

2. Update authorized redirect URIs in Google/GitHub console

3. Use strong, randomly generated JWT_SECRET

4. Enable HTTPS for all communications

5. Set up proper CORS configuration for production domain

## Files Modified/Created

- `server.js` - OAuth routes and Passport strategies (already implemented)
- `client/src/app/services/auth.service.ts` - OAuth methods (already implemented)
- `client/src/app/components/auth-callback/auth-callback.component.ts` - OAuth callback handler (already implemented)
- `client/src/app/components/register/register.component.ts` - Social login buttons (already implemented)
- `client/src/app/components/login/login.component.ts` - Social login buttons (just added)
- `.env.example` - Environment variables template (created)
- `SOCIAL_LOGIN_SETUP.md` - This guide (created)

## Next Steps

1. Get OAuth credentials from Google and GitHub
2. Add credentials to `.env` file
3. Test the OAuth flow
4. Deploy to production with proper configuration

For any issues or questions, check the browser console and backend logs for error messages.
