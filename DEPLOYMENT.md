# Deployment Guide - Railway.app

## Step 1: Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub account
3. Authorize Railway

## Step 2: Push Code to GitHub

### Create GitHub Repository:
```bash
cd my-shopify-app
git add .
git commit -m "Initial Shopify app commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/my-shopify-app.git
git push -u origin main
```

## Step 3: Deploy to Railway

1. Go to [Railway Console](https://railway.app/dashboard)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Select your `my-shopify-app` repository
5. Give it a name and deploy

## Step 4: Add Environment Variables in Railway

In Railway Dashboard:
1. Go to your project
2. Click on the deployment
3. Go to "Variables" tab
4. Add these variables:

```
SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
SHOPIFY_APP_URL=https://your-railway-app.railway.app
SHOPIFY_SCOPES=write_products,read_products,write_inventory,read_inventory
NODE_ENV=production
```

## Step 5: Shopify Partner Setup

1. Go to [Shopify Partner Dashboard](https://partners.shopify.com)
2. Click "Apps and sales channels"
3. Click "Create an app"
4. Fill in:
   - App name: `My Shopify App`
   - App URL: `https://your-railway-app.railway.app`
   - Redirect URL: `https://your-railway-app.railway.app/auth/callback`

5. Copy the API Key and Secret
6. Add them to Railway environment variables

## Step 6: Create Development Store

1. In Partner Dashboard, go to "Development stores"
2. Click "Create an app store"3. Fill in store details
4. Complete the setup

## Step 7: Install App on Development Store

1. In Partner Dashboard, go to your app
2. Click "Test on development store"
3. Select your development store
4. Click "Install"

## Important Notes

- **App URL** must match your Railway domain exactly
- **Redirect URL** format: `https://your-domain/auth/callback`
- Environment variables must match exactly
- After deploying, wait 2-3 minutes for Railway to start the server

## Find Your Railway URL

Check your Railway dashboard under Deployments > Settings > Domain

## Troubleshooting

If deployment fails:
1. Check logs: Railway Dashboard > Deployments > Logs
2. Ensure all environment variables are set
3. Check package.json has correct build script
4. Try redeploying: Click "Redeploy" in Railway

## Local Testing (Optional)

Test locally before deploying:
```bash
npm install -g ngrok
ngrok http 3000
```

Use the ngrok URL for testing.

For more info: [Railway Docs](https://docs.railway.app) | [Shopify Docs](https://shopify.dev)
