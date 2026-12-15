# bestaiseoagents.com

Astro static site on Vercel (with two serverless form routes). "Best AI SEO Agents" directory: 6 task rankings x 3 picks, plus agent profiles.

## Rules
- Never invent facts. Every agent fact has a source id from src/data/sources.ts. If a vendor publishes no price, say "Not published".
- Rank is local to each task. Never compute or show an overall score or star ratings. No AggregateRating schema.
- The editor's picks live in src/data/rankings.json (Stef's file). Keep `builder_instructions` off public pages.
- Researched additions go in src/data/agents.ts with `added: 'researched'` and in `also` in src/data/categories.ts (unranked).
- Secrets (DISCORD_WEBHOOK_URL, RESEND_API_KEY, SUBMIT_TO_EMAIL, SUBMIT_FROM_EMAIL) live only in Vercel env vars. PUBLIC_GTM_ID is the GTM container.
- Run `npm run build` (includes scripts/postbuild-verify.mjs) before every deploy.

## Where things live
- Site config, dates, disclosure: src/data/site.ts · Agents: src/data/agents.ts · Sources: src/data/sources.ts
- Task pages: src/pages/[slug].astro · Profiles: src/pages/agents/[id].astro · Directory: src/pages/agents/index.astro
- Schema: src/lib/schema.ts · Forms: src/lib/notify.ts, src/pages/api/* · Tracking: src/scripts/tracking.ts (plan in docs/TRACKING.md)
- Styles: src/styles/global.css · Brand images: scripts/make-brand-assets.mjs

## Project state (2026-12-15)
- First build: home, 6 rankings, 16 profiles, directory, method, about, privacy, submit, contact, sitemap, robots, llms.txt, /data/agents.json.
- Built: Top 10 per task, logos at build time, pricing, /compare/ (pairs from top 5 per task, src/data/compare.ts), /alternatives/<id>/, /find-an-agent/ picker.
- Pending: publisher details, GTM ID, Discord/Resend env vars, guides.
