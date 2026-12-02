# Portfolio admin — setup & how to use

Your website's content (profile, position, photo, certificates, events, projects, experience…)
is stored in **Supabase** and edited from **`/admin`** — no code changes needed.

- Website: `https://your-site.vercel.app`
- Admin: `https://your-site.vercel.app/admin` (on your PC: http://localhost:3000/admin)

---

## One-time setup (≈5 minutes)

### 1. Create the database table and image storage
1. Open your project on [supabase.com](https://supabase.com).
2. Left menu → **SQL Editor** → **New query**.
3. Open [`supabase/setup.sql`](supabase/setup.sql), copy **everything**, paste it in, click **Run**.
   You should see *"Success. No rows returned"*.

### 2. Create your admin login
1. Left menu → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Email: `jorizzels@gmail.com` (must match the email in `setup.sql`), choose a strong password,
   tick **Auto Confirm User**, click **Create user**.
3. So nobody else can make an account: **Authentication** → **Sign In / Providers** →
   turn **off** “Allow new users to sign up” → Save.
   (Even if someone did sign up, the database only accepts changes from your email.)

### 3. Keys
- On your PC they're already in `.env.local`.
- On Vercel: **Project → Settings → Environment Variables**, add both:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

  then **Redeploy** once.

### 4. First save
Open `/admin`, sign in, and click **Save changes** once. That copies your current website
content into Supabase. From then on, every save goes live right away.

---

## Everyday use
1. Go to `/admin` and sign in.
2. Pick a section on the left (Profile, Certificates, Events, Projects…).
3. **Add** with the “+ Add …” button, **edit** with ✎, **reorder** with ↑ ↓, **delete** with 🗑.
4. Upload images with the pink **+** boxes (big photos are shrunk automatically).
5. Click **Save changes** (top right). The live site updates immediately.

Good to know
- Nothing changes on the site until you click **Save changes**.
- If Supabase is ever unreachable, the site shows the built-in content from `src/data/portfolio.ts`, so it never goes blank.
- Images you remove from a certificate stay in Supabase Storage (Storage → `portfolio`) — you can delete old ones there if you want to free space.
