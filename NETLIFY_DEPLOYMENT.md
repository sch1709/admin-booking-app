# Deploy to Netlify via UI - Quick Guide

## ✅ Pre-deployment Checklist
All necessary files are already configured in your project:
- ✅ `netlify.toml` - Netlify configuration
- ✅ `vite.config.js` - Build configuration  
- ✅ `src/helpers/api.js` - Updated for environment variables
- ✅ `.gitignore` - Prevents sensitive files from being committed

## 🚀 Deployment Steps

### 1. Push Your Code to GitHub
```bash
git add .
git commit -m "Prepare for Netlify deployment"
git push origin main
```

### 2. Deploy on Netlify
1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to **GitHub** and authorize Netlify
4. Select your repository: `sch1709/admin-booking-app`
5. Configure build settings:
   - **Branch:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **"Deploy site"**

### 3. Configure Environment Variables
After deployment, you need to set your Railway backend URL:

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** → **Environment variables**
3. Click **"Add a variable"**
4. Add:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://your-railway-app-name.railway.app/api`
5. Click **"Save"**
6. Go to **Deploys** and click **"Trigger deploy"** → **"Deploy site"**

### 4. Update Railway Backend CORS
Add your new Netlify URL to your Railway backend's CORS configuration:

```javascript
// In your Railway backend CORS settings
const corsOptions = {
  origin: [
    'http://localhost:3005',
    'https://your-netlify-site-name.netlify.app'  // Add this line
  ],
  credentials: true
};
```

### 5. Test Your Deployment
1. Visit your Netlify URL (you'll get this after deployment)
2. Try logging in
3. Test all functionality
4. Check browser console for any errors

## 📝 Important Notes
- Replace `your-railway-app-name.railway.app` with your actual Railway URL
- Replace `your-netlify-site-name.netlify.app` with your actual Netlify URL
- The environment variable MUST start with `VITE_` to be accessible in your React app
- After setting environment variables, you need to redeploy for changes to take effect

## 🔧 If Something Goes Wrong
- Check the deploy logs in Netlify dashboard
- Verify environment variables are set correctly
- Ensure your Railway backend is running
- Check browser Network tab for API call errors