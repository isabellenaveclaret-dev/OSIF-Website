# OSIF Barcelona Website

This is a modern, responsive website built for the Orquesta Sinfónica del Instituto Francés de Barcelona (OSIF Barcelona) using React, Vite, and (optionally) Supabase.

## Setup & Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Database configuration (Optional)**:
   The app currently works with mock data. If you want to connect to a real database:
    Organization: OSIF Project: Website MDP:OSIF@Barcelona00
   - Create a project on [Supabase](https://supabase.com/).
   - Execute the SQL from `supabase_schema.sql` in the Supabase SQL Editor.
   - Copy `.env.example` to `.env` and fill in your Supabase credentials.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## Admin Panel

You can access the admin dashboard by navigating to `/admin` in the app. Currently, it uses a mock login. Just click "Entrar". Once you configure Supabase Auth, you can replace the mock login in `src/pages/admin/AdminDashboard.jsx`.

## How to Share and Test Remotely

If you want another person to test the site remotely **while it's running on your computer**:
1. You can run `npx localtunnel --port 5173` if you have the dev server running. This will give you a public URL you can share with anyone.
2. Alternatively, use Vite's built-in host exposure by running `npm run dev -- --host`. This will give you a local network IP (e.g., `http://192.168.1.X:5173`) that anyone on the same Wi-Fi can access.

## Deployment to Vercel

Vercel is the easiest place to host Vite/React applications.

1. **Push your code to GitHub**.
2. Go to [Vercel](https://vercel.com/) and sign up or log in.
3. Click **Add New Project** and import your GitHub repository.
4. Vercel will auto-detect "Vite" as the framework.
5. In the **Environment Variables** section, add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` if you are using the real database.
6. Click **Deploy**. Vercel will build and provide a public, live URL!


