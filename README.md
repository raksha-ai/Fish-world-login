# Supabase Auth Flow

This workspace now includes a complete email/password authentication flow built with Supabase Auth and a lightweight Vite + React app.

## Included Features

- Sign up with `supabase.auth.signUp`
- Login with `supabase.auth.signInWithPassword`
- Logout with `supabase.auth.signOut`
- Session persistence across refresh
- Global auth state via a provider
- Auth state listener via `supabase.auth.onAuthStateChange`
- Protected private routes
- Redirect logged-in users away from auth pages
- Signup validation for email and strong password
- Duplicate user handling
- Email verification success state
- SQL for a `profiles` table and auto-create trigger

## Required Env Vars

Create a `.env` file in the project root:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Only public client config lives in env vars. Do not place your Supabase service role key in the frontend.

## Install And Run

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Supabase Setup

1. Create a Supabase project.
2. In Supabase, go to `Project Settings` -> `API`.
3. Copy the project URL into `VITE_SUPABASE_URL`.
4. Copy the anon public key into `VITE_SUPABASE_ANON_KEY`.
5. In `Authentication` -> `Providers`, make sure `Email` is enabled.
6. If you want email verification, enable `Confirm email`.
7. In the SQL editor, run the SQL from [supabase/profiles.sql](/Users/a61982/Documents/Project Codex/supabase/profiles.sql).

## Project Structure

- [src/lib/supabase.js](/Users/a61982/Documents/Project Codex/src/lib/supabase.js): Supabase client configured from env vars only
- [src/auth/AuthProvider.jsx](/Users/a61982/Documents/Project Codex/src/auth/AuthProvider.jsx): global auth state, session restore, auth state listener
- [src/auth/route-guards.jsx](/Users/a61982/Documents/Project Codex/src/auth/route-guards.jsx): private/public route redirects
- [src/pages/SignupPage.jsx](/Users/a61982/Documents/Project Codex/src/pages/SignupPage.jsx): signup flow and validation
- [src/pages/LoginPage.jsx](/Users/a61982/Documents/Project Codex/src/pages/LoginPage.jsx): login flow and redirect
- [src/pages/DashboardPage.jsx](/Users/a61982/Documents/Project Codex/src/pages/DashboardPage.jsx): protected page and logout flow
- [supabase/profiles.sql](/Users/a61982/Documents/Project Codex/supabase/profiles.sql): profiles table, RLS, and signup trigger

## Notes

- Existing Figma plugin files remain in the repository, but the auth flow lives in the new web app files.
- Supabase automatically persists the browser session when `persistSession` is enabled in the client config.
