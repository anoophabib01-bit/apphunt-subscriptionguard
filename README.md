# SubscriptionGuard — AI Subscription Manager

Your AI agent that manages subscriptions, negotiates bills, and cancels what you don't use.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19 + Tailwind CSS 4
- **Icons:** lucide-react
- **Database:** Supabase (PostgreSQL)
- **AI:** OpenAI API (optional, for smart negotiation)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Copy the project URL and anon key from **Settings → API**
3. Run the migration in **SQL Editor**:
   ```bash
   # Copy contents of supabase/migrations/001_initial.sql
   # and paste into the Supabase SQL Editor, then run it
   ```
4. Enable **Email** auth in **Authentication → Providers**

### 3. Configure Environment

```bash
cp .env.local.example .env.local
```

Fill in your values:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `OPENAI_API_KEY` | (Optional) OpenAI API key for AI features |

### 4. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
subscriptionguard/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (Inter font, metadata)
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Tailwind + theme
│   │   └── dashboard/
│   │       └── page.tsx        # Main app with demo data
│   └── lib/
│       └── db/
│           └── schema.ts       # TypeScript interfaces
├── supabase/
│   └── migrations/
│       └── 001_initial.sql     # Subscriptions + savings_log tables
├── .env.local.example
└── README.md
```

## Features

- **Scan** — AI scans your email for subscription receipts
- **Track** — See all subscriptions in one dashboard
- **Negotiate** — AI generates negotiation scripts for bills
- **Cancel** — One-click cancellation with confirmation
- **Save** — Track total money saved over time

## License

MIT
