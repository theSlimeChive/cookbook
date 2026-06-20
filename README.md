# Jalen's Cookbook — Deploy Guide

## What this is
A personal meal prep app with AI recipe suggestions, week planning, and markdown export.
Built as a static frontend + Vercel serverless functions + Supabase database.

---

## Step 1 — Supabase (database)

1. Go to [supabase.com](https://supabase.com) and sign in with GitHub
2. Click **New Project**, name it `cookbook`, pick a region close to you
3. Once it's ready, go to **SQL Editor** in the left sidebar
4. Paste the contents of `supabase-setup.sql` and click **Run**
5. Go to **Settings → API** and copy:
   - **Project URL** → you'll need this
   - **service_role** key (under "Project API keys") → you'll need this

---

## Step 2 — Anthropic API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Click **API Keys → Create Key**
3. Copy the key — you'll need this

---

## Step 3 — Push to GitHub

```bash
cd cookbook
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cookbook.git
git push -u origin main
```

---

## Step 4 — Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New → Project**
3. Import your `cookbook` repo
4. Under **Environment Variables**, add these three:
   ```
   ANTHROPIC_API_KEY    = sk-ant-...your key...
   SUPABASE_URL         = https://xxxxx.supabase.co
   SUPABASE_SERVICE_KEY = eyJ...your service role key...
   ```
5. Click **Deploy**

Vercel gives you a live URL like `cookbook-jalen.vercel.app` in about 60 seconds.

---

## Done ✓

- Open the URL on any device — phone, laptop, work computer
- Add to Home Screen on your phone for an app-like experience
- Recipes persist in Supabase across all devices
- AI chat hits your Anthropic key securely via the serverless proxy
- Week plans save and sync across devices
- MD files download locally whenever you finalize a week

---

## Updating the app

Make changes to `public/index.html` locally, then:

```bash
git add .
git commit -m "update"
git push
```

Vercel auto-deploys in ~30 seconds.
