# Deployment Guide

## Upload to GitHub
1. Create a repository (e.g. `portfolio`) on github.com.
2. In the project folder:
```
git init
git add .
git commit -m "Premium portfolio"
git branch -M main
git remote add origin https://github.com/<username>/portfolio.git
git push -u origin main
```

## GitHub Pages
Repo > Settings > Pages > Source: "Deploy from a branch" > `main` / `/ (root)` > Save. Your site: `https://<username>.github.io/portfolio/`

## Vercel
1. Sign in at vercel.com with GitHub > **Add New > Project** > import the repo.
2. Framework Preset: **Other**. Leave build command and output directory empty.
3. Click **Deploy**. (Or: `npm i -g vercel` then run `vercel` in the folder.)

## Netlify
Go to app.netlify.com > **Add new site > Import from Git** (or drag the folder into Netlify Drop). No build command; publish directory `.`

Custom 404: Netlify and Vercel use `404.html` automatically; GitHub Pages does too.
