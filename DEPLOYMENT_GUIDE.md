# Quick Netlify Deployment Guide

## 🚀 Fastest Way to Deploy (5 minutes)

### Option 1: Deploy via GitHub (Most Common)

1. **Upload to GitHub:**
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., "decision-assessment")
   - Follow the instructions to push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_URL
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Visit [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and authorize Netlify
   - Select your repository
   - Netlify auto-detects settings from `netlify.toml`
   - Click "Deploy site"
   - ✅ Done! Your site will be live in 1-2 minutes

### Option 2: Drag & Drop (No Git Required)

1. **Build locally:**
   ```bash
   npm install
   npm run build
   ```

2. **Deploy:**
   - Go to [Netlify Drop](https://app.netlify.com/drop)
   - Drag the `dist` folder onto the page
   - ✅ Instantly deployed!

### Option 3: Netlify CLI

1. **Install CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   npm install
   npm run build
   netlify deploy --prod
   ```
   - Select "Create & configure a new site"
   - Choose your team
   - Enter site name (or leave blank for random name)
   - Deploy folder: `dist`
   - ✅ Live URL provided immediately!

## 📝 Important Notes

- **Node Version**: Netlify uses Node 18 by default (works perfectly)
- **Build Time**: Usually 1-2 minutes
- **Custom Domain**: You can add your own domain in Netlify settings
- **HTTPS**: Automatically enabled
- **Updates**: Just push to GitHub, and Netlify auto-deploys

## 🔧 Troubleshooting

**Build fails?**
- Check the build log in Netlify dashboard
- Ensure all dependencies are in `package.json`

**Site shows blank page?**
- Check browser console for errors
- Verify `dist` folder was published

**Need help?**
- Netlify docs: https://docs.netlify.com/
- Netlify support: https://www.netlify.com/support/

## 🎉 After Deployment

Your assessment tool will be live at: `https://YOUR-SITE-NAME.netlify.app`

You can:
- Share the URL with anyone
- Add a custom domain
- View analytics in Netlify dashboard
- Make updates by pushing to GitHub (auto-deploys)
