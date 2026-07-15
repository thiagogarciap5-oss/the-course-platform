# Deployment Instructions

## Quick Setup: GitHub + Vercel

Follow these steps to deploy YOUR-COURSE-PLATFORM.vercel.app

### Step 1: Create GitHub Account (if needed)
1. Go to https://github.com
2. Sign up for free

### Step 2: Create Repository
1. Go to https://github.com/new
2. Repository name: `the-course-platform`
3. Select "Public" (free hosting)
4. Click "Create repository"

### Step 3: Push Code to GitHub

Run these commands in the project folder:

```bash
cd the-course-platform

# Initialize git (if not already)
git init

# Add remote (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/the-course-platform.git

# Commit all changes
git add .
git commit -m "Initial commit: THE Course platform"

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Connect to Vercel

1. Go to https://vercel.com/new
2. Click "Import Project"
3. Select your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"

### Step 5: Your URL is Ready!

After deployment, Vercel will give you a URL like:
```
the-course-platform.vercel.app
```

You can also add a custom domain later from Vercel settings.

---

## Alternative: Vercel CLI (No GitHub Required)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (in project folder)
cd the-course-platform
vercel

# For production deployment
vercel --prod
```

---

## For the Free URL: yourname.vercel.app

Vercel's free tier automatically gives you a subdomain:
- Format: `project-name.vercel.app`
- Example: `the-course-platform.vercel.app`

To customize `project-name`, go to:
Vercel Dashboard → Project Settings → General → Project Name

---

## Troubleshooting

### "Permission denied" when pushing?
```bash
# Make sure your token has repo access, then:
git remote set-url origin https://GITHUB_TOKEN@github.com/YOUR-USERNAME/the-course-platform.git
git push -u origin main --force
```

### Vercel deployment failed?
1. Check the deployment logs
2. Make sure `package.json` has the correct build command
3. Verify environment variables (none needed for basic deployment)

---

## What's Been Built

✅ **Complete Learning Platform**
- Landing page with hero, categories, featured courses
- Course catalog with filtering
- Individual course pages with modules
- Lesson player with sidebar navigation
- User authentication (local storage)
- Profile page with progress tracking
- 24/7 automation setup for adding new courses
- Dark theme with purple/blue gradients

✅ **User System**
- Sign up / Sign in
- Track completed lessons
- Bookmark lessons
- View progress statistics

✅ **Automation Ready**
- Course generator templates
- OpenHands skill for automated content
- GitHub Actions workflow for scheduled generation

---

## Next Steps After Deployment

1. **Add More Courses**: Edit `src/data/courses.ts`
2. **Customize Branding**: Change logo, colors, name
3. **Set Up Stripe**: Add payment for premium ($1/month)
4. **Enable 24/7 Agents**: Set up OpenHands automation
5. **Add Video Hosting**: Integrate YouTube or Vimeo
6. **Database**: Migrate from JSON to a real database

---

## Need Help?

Open an issue on GitHub or contact support for assistance.
