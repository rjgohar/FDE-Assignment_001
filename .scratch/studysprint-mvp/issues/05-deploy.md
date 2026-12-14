# 05: Deploy to Vercel

**What to build:** StudySprint is live on a public Vercel URL and backed by the Supabase database. Every push to the main branch redeploys automatically. This can be done right after 01, so the later tickets go straight to production.

Spec: `.scratch/studysprint-mvp/spec.md`

**Blocked by:** 01

**Status:** ready-for-human

Why human: linking the Vercel project to the repo and entering the Supabase secrets in Vercel's environment settings need the owner's accounts. An agent can prepare everything else and check the result.

- [ ] The repo is pushed to a remote and connected to a Vercel project
- [ ] The Supabase environment variables are set in Vercel (Production and Preview). The secret key isn't exposed to the browser
- [ ] The schema migration has been applied to the production Supabase database
- [ ] The production URL shows the home page, and creating a deck there saves it in Supabase
- [ ] The README contains the live URL, setup steps, and the known limitations (shared global data, last write wins)
- [ ] No `.env` file is committed
