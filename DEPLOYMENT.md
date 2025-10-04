# Deployment Guide for Netlify

## Prerequisites
1. Your Railway backend is deployed and working
2. You have your Railway backend URL (e.g., `https://your-app-name.railway.app`)

## Steps to Deploy on Netlify

### 1. Set Environment Variables
You need to provide your Railway backend URL. You have two options:

#### Option A: Create .env.local file (for local testing)
```bash
VITE_API_BASE_URL=https://your-railway-app-name.railway.app/api
```

#### Option B: Set environment variables directly in Netlify (recommended for production)
1. Go to your Netlify site dashboard
2. Go to Site settings > Environment variables
3. Add this variable:
   - Key: `VITE_API_BASE_URL`
   - Value: `https://your-railway-app-name.railway.app/api`

### 2. Deploy to Netlify

#### Method 1: Netlify CLI (Recommended)
1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Initialize your site:
   ```bash
   netlify init
   ```

4. Deploy:
   ```bash
   netlify deploy --prod
   ```

#### Method 2: Git Integration
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to Netlify dashboard
3. Click "New site from Git"
4. Connect your repository
5. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables in site settings
7. Deploy

### 3. Configure Your Railway Backend for CORS
Make sure your Railway backend allows requests from your Netlify domain. Add your Netlify URL to the CORS configuration in your backend.

Example CORS setup (add your Netlify URL):
```javascript
// In your Railway backend
const corsOptions = {
  origin: [
    'http://localhost:3005',
    'https://your-netlify-app.netlify.app'  // Add your Netlify URL here
  ],
  credentials: true
};
```

### 4. Test Your Deployment
1. Visit your Netlify URL
2. Test login functionality
3. Verify API calls are working
4. Check browser console for any errors

## Important Notes
- The `netlify.toml` file is configured for client-side routing
- Environment variables must start with `VITE_` to be accessible in the frontend
- Your Railway backend URL should not have a trailing slash
- Make sure your Railway backend is configured to accept requests from your Netlify domain

## Troubleshooting
- If API calls fail, check the Network tab in browser dev tools
- Verify environment variables are set correctly in Netlify
- Ensure CORS is properly configured on your Railway backend
- Check that your Railway backend is running and accessible