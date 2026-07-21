# How to Host MindSpace Chat App for 100% FREE 🚀

Since your goal is to help depressed and lonely individuals without spending any money, this setup uses **100% Free Forever Tier Infrastructure**.

---

## 🏗️ Free Stack Architecture
1. **Frontend Hosting**: **Vercel** / **Netlify** / **Cloudflare Pages** (Free Unlimited Bandwidth & SSL)
2. **Database & Realtime WebSockets**: **Supabase** (Free Tier - PostgreSQL + WebSockets + 500MB storage)

---

## Step 1: Set Up Free Supabase Backend (5 minutes)

1. Go to [https://supabase.com](https://supabase.com) and click **Start your project** (Sign up with GitHub or Google).
2. Click **New Project**, choose a project name (e.g. `mindspace-chat`), set a database password, and choose a free region.
3. Once created, click **SQL Editor** on the left menu.
4. Open `supabase_schema.sql` in this project folder, copy all contents, paste into the Supabase SQL editor, and click **Run**.
5. Go to **Project Settings → API** in Supabase:
   - Copy **Project URL**
   - Copy **anon public API key**

---

## Step 2: Deploy Frontend on Vercel for Free (3 minutes)

1. Upload your project folder to a free [GitHub Repository](https://github.com/new).
2. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New... → Project**, then select your `chatapp` repository.
4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = (Your Supabase Project URL from Step 1)
   - `VITE_SUPABASE_ANON_KEY` = (Your Supabase Anon Key from Step 1)
5. Click **Deploy**. Vercel will build your site in ~30 seconds and provide a free domain (e.g. `https://mindspace-chat.vercel.app`).

---

## 🧪 Testing Locally (No API Keys Needed!)

Even before setting up Supabase, the app is pre-configured with a **Local Multi-Tab Realtime Engine**.
1. Run `npm run dev` in your terminal.
2. Open `http://localhost:5173` in **two separate browser windows** (or Incognito mode).
3. Chat between the two windows — messages and direct messages deliver instantaneously in real time!
