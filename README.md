# SubscriptionGuard

> Your AI agent that manages subscriptions, negotiates bills, and cancels what you don't use.

**Stack:** Next.js 16 · Supabase · Stripe · OpenAI · Tailwind 4

---

## What It Does

SubscriptionGuard is an AI-powered subscription manager that:

1. **Detects** — Scans your Gmail for subscription emails (receipts, trial expirations, price increases)
2. **Negotiates** — AI drafts negotiation emails sent from your address to lower bills
3. **Cancels** — Navigates you through cancellation flows with one click

**The agent framing:** Not a tracker, not a dashboard — an autonomous billing concierge that *does the job*.

## Quick Start

```bash
git clone https://github.com/anoophabib01-bit/apphunt-subscriptionguard.git
cd subscriptionguard
npm install
cp .env.local.example .env.local
# Fill in Supabase + OpenAI + Gmail + Resend keys
npm run dev
```

Open http://localhost:3000

## Required Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# OpenAI
OPENAI_API_KEY=sk-...

# Gmail API
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# Resend (outbound email)
RESEND_API_KEY=re_...

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# Sentry
SENTRY_DSN=https://...
SENTRY_AUTH_TOKEN=...
SENTRY_ORG=...
SENTRY_PROJECT=subscriptionguard
NEXT_PUBLIC_SENTRY_DSN=https_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Project Structure

```
subscriptionguard/
├── src/app/
│   ├── (marketing)/
│   │   ├── page.tsx              # Landing page
│   │   ├── pricing/page.tsx      # Pricing page
│   │   └── blog/page.tsx         # Blog
│   ├── (app)/
│   │   ├── dashboard/page.tsx    # Savings overview, alerts
│   │   ├── subscriptions/        # Subscription management
│   │   ├── alerts/               # Price alerts & trial warnings
│   │   └── settings/             # Preferences, approval settings
│   ├── onboarding/               # Connect email → scan → review
│   └── api/
│       ├── auth/login/route.ts
│       ├── auth/signup/route.ts
│       ├── checkout/route.ts
│       └── ...
├── src/lib/
│   ├── gmail/scanner.ts           # Gmail API scan logic
│   ├── gmail/parser.ts            # LLM-based email parsing
│   ├── ai/classify.ts             # Classify subscription emails
│   ├── ai/extract.ts              # Extract subscription details
│   ├── ai/negotiate.ts            # Generate negotiation drafts
│   ├── ai/detect-price-change.ts  # Detect price increase emails
│   ├── stripe/client.ts
│   ├── stripe/webhooks.ts
│   └── email/resend.ts            # Send negotiation emails
├── src/components/
│   ├── ui/                        # shadcn/ui
│   ├── dashboard/
│   │   ├── SavingsCounter.tsx
│   │   ├── AlertFeed.tsx
│   │   └── QuickActions.tsx
│   ├── subscriptions/
│   │   ├── SubscriptionList.tsx
│   │   ├── CancelFlow.tsx
│   │   └── NegotiationModal.tsx
│   └── onboarding/
│       ├── EmailConnect.tsx
│       ├── ScanProgress.tsx
│       └── ReviewDetected.tsx
└── supabase/
    └── migrations/001_initial.sql
```

## Core Architecture

```
User connects Gmail (OAuth)
         │
         ▼
   Gmail API scan (Inngest cron)
         │
         ▼
   LLM classifies emails as subscription-related
   LLM extracts: name, amount, billing date, cancellation URL
         │
         ▼
   Store in subscriptions table
   Flag price increases, trial expirations
         │
         ▼
   Dashboard shows detected subscriptions + alerts
         │
         ▼
   User clicks "Negotiate" → AI drafts email → user approves → Resend sends
   User clicks "Cancel" → AI navigates to cancellation page
```

## Railway Deployment

SubscriptionGuard is deployed on Railway.

### Live URL

**https://subscriptionguard-production.up.railway.app**

### Railway Project Details

| Field | Value |
|---|---|
| **Project name** | subscriptionguard |
| **Project ID** | `d4b5b4f1-68c0-422b-a76d-b42d4bb384a2` |
| **Environment** | production |
| **Environment ID** | `55b1719e-a76f-4ddc-af2c-f64ef914249d` |
| **Region** | sfo (San Francisco) |
| **Status** | ✅ Online |
| **Replicas** | 1 running, 0 crashed |

### Service Details

| Field | Value |
|---|---|
| **Service name** | subscriptionguard |
| **Service ID** | `2a78941e-ad97-4c9b-8d9e-8a644f8bb362` |
| **Latest deployment ID** | `322a92d4-d1b0-4f53-b035-0987eb59191d` |
| **Deployment status** | ✅ SUCCESS |
| **Last deployed** | 2026-12-26 13:51:17 IST |
| **Public domain** | `subscriptionguard-production.up.railway.app` |
| **Internal domain** | `subscriptionguard.railway.internal` |
| **Port** | 3000 |
| **Build system** | Nixpacks (auto-detected from package.json) |
| **Start command** | `next start` (from package.json scripts) |

### Environment Variables on Railway

Currently set:

| Variable | Value |
|---|---|
| `PORT` | 3000 |
| `RAILWAY_*` | Auto-injected by Railway |

> **⚠️ Action required:** Supabase, OpenAI, Stripe, Gmail OAuth, and Resend env vars are **not yet configured**. Add them in the Railway dashboard:
> ```bash
> railway variables set NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
> railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
> railway variables set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
> railway variables set OPENAI_API_KEY=sk-...
> # ... etc
> ```

### How to Deploy Updates

```bash
# 1. Make changes locally, then push to GitHub
git add -A && git commit -m "your change" && git push

# 2. Railway auto-deploys from main branch
#    Watch: railway logs
```

### Common Commands

```bash
railway logs        # Tail live logs
railway open        # Open in browser
railway shell       # SSH into container
railway redeploy    # Force redeploy
railway variables   # List all env vars
railway variables set KEY=value  # Set env var
```

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 16 + Tailwind 4 + shadcn/ui |
| Auth | Supabase Auth + Gmail OAuth |
| Database | Supabase PostgreSQL |
| AI | OpenAI GPT-4o |
| Email (inbound) | Gmail API (read-only OAuth) |
| Email (outbound) | Resend |
| Payments | Stripe |
| Background jobs | Inngest |
| Monitoring | Sentry |
| Hosting | Railway + Supabase |

## Key Features

### Email Detection
- Periodic Gmail inbox scan via Gmail API
- LLM classifies each email: subscription receipt, price increase, trial warning, or irrelevant
- Extracts structured data: merchant name, amount, billing cycle, next charge date

### AI Negotiation
- When a price increase is detected, AI drafts a negotiation email
- Email is sent from the user's address (via Resend with their consent)
- User reviews and approves before sending

### Cancellation Flow
- AI identifies the cancellation URL from the subscription email
- Guided flow walks user through cancellation steps
- Tracks cancellation status

## Railway Deployment

SubscriptionGuard is deployed on Railway.

### Live URL

**https://subscriptionguard-production.up.railway.app**

### Railway Project Details

| Field | Value |
|---|---|
| **Project name** | subscriptionguard |
| **Project ID** | `d4b5b4f1-68c0-422b-a76d-b42d4bb384a2` |
| **Environment** | production |
| **Environment ID** | `55b1719e-a76f-4ddc-af2c-f64ef914249d` |
| **Region** | sfo (San Francisco) |
| **Status** | ✅ Online |
| **Replicas** | 1 running, 0 crashed |

### Service Details

| Field | Value |
|---|---|
| **Service name** | subscriptionguard |
| **Service ID** | `2a78941e-ad97-4c9b-8d9e-8a644f8bb362` |
| **Latest deployment ID** | `322a92d4-d1b0-4f53-b035-0987eb59191d` |
| **Deployment status** | ✅ SUCCESS |
| **Last deployed** | 2026-12-26 13:51:17 IST |
| **Public domain** | `subscriptionguard-production.up.railway.app` |
| **Internal domain** | `subscriptionguard.railway.internal` |
| **Port** | 3000 |
| **Build system** | Nixpacks (auto-detected from package.json) |
| **Start command** | `next start` |

### Environment Variables on Railway

Currently set:

| Variable | Value |
|---|---|
| `PORT` | 3000 |
| `RAILWAY_*` | Auto-injected by Railway |

> **⚠️ Action required:** Supabase, OpenAI, Stripe, Gmail OAuth, and Resend env vars are **not yet configured**. Add them via:
> ```bash
> railway variables set NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
> railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
> railway variables set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
> railway variables set OPENAI_API_KEY=sk-...
> railway variables set GOOGLE_CLIENT_ID=...
> railway variables set GOOGLE_CLIENT_SECRET=...
> railway variables set RESEND_API_KEY=re_...
> railway variables set STRIPE_SECRET_KEY=sk_...
> ```

### Common Commands

```bash
railway logs          # Tail live logs
railway open          # Open in browser
railway shell         # SSH into container
railway redeploy      # Force redeploy
railway variables     # List all env vars
railway variables set KEY=value  # Set env var
```

## Product Hunt Strategy

- **Category:** AI Agents (6.8% top-5 rate)
- **Tagline:** "Your AI agent that manages subscriptions, negotiates bills, and cancels what you don't use"
- **Comment hook:** "How much did we save you?" — the savings metric drives engagement

See the full strategy in the [apphunt-suite](https://github.com/anoophabib01-bit/apphunt-suite) repo.

## License

MIT
