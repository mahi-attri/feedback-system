# Deployment Guide - Vercel

## Prerequisites
- GitHub account
- Vercel account (sign up at https://vercel.com)
- Groq API key (get free at https://console.groq.com/keys)

## Step-by-Step Deployment

### Method 1: Using GitHub (Recommended)

1. **Push code to GitHub:**
```bash
cd feedback-system
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/feedback-system.git
git push -u origin main
```

2. **Connect to Vercel:**
- Go to https://vercel.com/new
- Click "Import Git Repository"
- Select your `feedback-system` repository
- Click "Import"

3. **Configure Environment Variables:**
- In the Vercel dashboard, go to Settings > Environment Variables
- Add: `GROQ_API_KEY` with your actual API key
- Click "Save"

4. **Deploy:**
- Click "Deploy"
- Wait for deployment to complete (usually 1-2 minutes)
- Your URLs will be:
  - User Dashboard: `https://your-app-name.vercel.app/user`
  - Admin Dashboard: `https://your-app-name.vercel.app/admin`

### Method 2: Using Vercel CLI

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy from project directory:**
```bash
cd feedback-system
vercel
```

4. **Add environment variable:**
```bash
vercel env add GROQ_API_KEY
# Paste your API key when prompted
# Select "Production" when asked
```

5. **Deploy to production:**
```bash
vercel --prod
```

## Post-Deployment Checklist

- [ ] User dashboard loads successfully
- [ ] Submit test feedback and verify AI response
- [ ] Admin dashboard shows submitted feedback
- [ ] Auto-refresh works on admin dashboard
- [ ] Error handling works (try empty review)
- [ ] Filtering works on admin dashboard
- [ ] Mobile responsive design verified

## Troubleshooting

**Problem: API calls failing**
- Solution: Verify GROQ_API_KEY is set in environment variables

**Problem: Data not persisting**
- Expected: In-memory storage resets on deployment/restart
- Solution: This is normal for the demo version

**Problem: Build errors**
- Solution: Ensure all dependencies are in package.json
- Run `npm install` locally to verify

**Problem: 404 errors on routes**
- Solution: Ensure Next.js app router structure is correct
- Check that files are in `app/` directory, not `pages/`

## Custom Domain (Optional)

1. Go to project settings in Vercel
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Environment Variables Required

| Variable | Description | Required |
|----------|-------------|----------|
| GROQ_API_KEY | Google Groq API key | Yes |

## Monitoring & Analytics

After deployment, monitor:
- Response times in Vercel dashboard
- Error logs in Vercel Logs
- Usage stats in Gemini API console

## Updating the Deployment

For GitHub integration:
```bash
git add .
git commit -m "Your update message"
git push
```
Vercel will automatically redeploy.

For CLI:
```bash
vercel --prod
```
