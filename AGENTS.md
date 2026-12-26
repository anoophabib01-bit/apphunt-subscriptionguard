# Agent Handoff — SubscriptionGuard

## What This App Is

SubscriptionGuard is an AI subscription manager that autonomously detects, negotiates, and cancels subscriptions. It scans the user's Gmail for subscription emails, uses LLM to extract subscription details, drafts negotiation emails for price increases, and guides users through cancellation flows.

**Current status:** Scaffolded + deployed. Landing page, auth (signup/login), dashboard shell, pricing page exist and are live. Core features (Gmail scanning, LLM negotiation, cancellation flow) are not yet built.

## Key Decisions Already Made

- **Auth:** Supabase Auth with auto-confirmed email
- **AI:** OpenAI GPT-4o for email classification, extraction, and negotiation
- **Email (inbound):** Gmail API (read-only OAuth)
- **Email (outbound):** Resend
- **Payments:** Stripe (free/pro tier)
- **Background jobs:** Inngest (for periodic inbox scanning)

## Live Deployment

**URL:** https://subscriptionguard-production.up.railway.app

| Field | Value |
|---|---|
| Project ID | `d4b5b4f1-68c0-422b-a76d-b42d4bb384a2` |
| Service ID | `2a78941e-ad97-4c9b-8d9e-8a644f8bb362` |
| Environment | production |
| Region | sfo |
| Status | ✅ Online |
| Last deployed | 2026-12-26 13:51 IST |

> **⚠️ Env vars not yet configured** on Railway — Supabase, OpenAI, Stripe, Gmail OAuth, Resend all need to be added. Only `PORT` and Railway defaults are set. Add them via `railway variables set KEY=value`.

## File Structure

```
src/app/
├── (marketing)/
│   ├── page.tsx                    # Landing page
│   ├── pricing/page.tsx            # Pricing page
│   └── blog/page.tsx               # Blog
├── (app)/
│   ├── dashboard/page.tsx          # Savings overview, alerts
│   ├── auth/callback/route.ts      # OAuth callback
│   └── api/
│       ├── auth/signup/route.ts
│       ├── auth/login/route.ts
│       └── checkout/route.ts
├── components/
│   ├── CookieConsent.tsx
│   ├── Navbar.tsx / Footer.tsx
│   └── animations/
└── lib/
    ├── supabase.ts / supabase-server.ts
    └── db/schema.ts

supabase/
└── migrations/001_initial.sql
```

## What Needs Building

### P0 — Core Features
1. Gmail OAuth connection flow
2. Email scanning pipeline (Gmail API → LLM classification)
3. Subscription detection (extract name, amount, billing date)
4. AI negotiation engine (draft + send emails via Resend)
5. Cancellation flow UI
6. Alerts system (price increases, trial expirations)

### P1 — Polish
7. Dashboard with savings counter
8. Email notifications (Resend)
9. Settings page (approval settings)

## Full Plan

See `apphunt-suite/plans/SubscriptionGuard.md` for the complete architecture, tech stack, and week-by-week build plan.

## Env Vars

See `.env.local.example`. Key additions vs base stack:
- `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` — Gmail OAuth
- `RESEND_API_KEY` — Outbound email

## How to Continue

1. Read `apphunt-suite/plans/SubscriptionGuard.md`
2. Start with Gmail OAuth integration
3. `npm run dev` → http://localhost:3000
