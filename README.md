# Minimal Mood Log

A passive-first anxiety moments companion for busy professionals. 1-tap micro-interventions (60-180s) with before/after relief tracking, meeting-based context suggestions, and Pro subscription for full library, exports, and longer history.

## Features

- **Anonymous Mode**: Works immediately without signup. Data stored in localStorage.
- **Quick Interventions**: 60-180 second guided exercises for anxiety relief.
- **Before/After Tracking**: Rate your anxiety before and after each session.
- **Context Tags**: Track what triggers your anxiety (pre-meeting, inbox spiral, etc.).
- **Meeting Suggestions**: Add meetings to get timely calm-down reminders.
- **Pro Features**: Full exercise library, 7-day insights, therapist-ready exports.

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Supabase (Auth + Database)
- Stripe (Subscriptions)

## Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/minimal-mood-log.git
cd minimal-mood-log
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Fill in your environment variables (see below).

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

### Required for Full Functionality

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |

### Optional (Stripe)

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | For verifying webhook signatures |
| `NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID` | Monthly price ID |
| `NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID` | Yearly price ID |

### App Configuration

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Your deployed app URL |

## Database Setup

1. Create a new Supabase project.

2. Run the schema migration:
```sql
-- Copy contents of supabase/schema.sql and run in Supabase SQL Editor
```

3. Run the RLS policies:
```sql
-- Copy contents of supabase/rls.sql and run in Supabase SQL Editor
```

## Stripe Setup

1. Create a Stripe account and get your API keys.

2. Create two products/prices:
   - Monthly Pro subscription
   - Yearly Pro subscription

3. Set up the webhook endpoint:
   - URL: `https://your-domain.com/api/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

4. Add the price IDs to your environment variables.

## Deployment

### Vercel (Recommended)

1. Push to GitHub.

2. Import project in Vercel.

3. Add environment variables in Vercel dashboard.

4. Deploy.

## Graceful Degradation

The app is designed to work even if services are not configured:

- **No Supabase**: Anonymous-only mode. Users can use the app with localStorage.
- **No Stripe**: Pro features hidden. Everyone uses Free tier.
- **No Price IDs**: Upgrade buttons hidden. App remains functional.

## File Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── app/
│   │   ├── page.tsx          # Main app (panic button, sessions)
│   │   ├── library/page.tsx  # Exercise library
│   │   └── account/page.tsx  # Account settings
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── privacy/page.tsx
│   ├── crisis/page.tsx
│   └── api/
│       ├── stripe/
│       │   ├── checkout/route.ts
│       │   ├── portal/route.ts
│       │   └── webhook/route.ts
│       ├── export/
│       │   ├── csv/route.ts
│       │   └── print/route.ts
│       └── migrate/route.ts
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   ├── ScoreSlider.tsx
│   ├── ExercisePlayer.tsx
│   ├── ExerciseCard.tsx
│   ├── ContextTagSelector.tsx
│   ├── WhatHelpedSelector.tsx
│   ├── RecapCard.tsx
│   ├── PaywallModal.tsx
│   ├── SignupPrompt.tsx
│   ├── MeetingSuggestion.tsx
│   ├── MeetingManager.tsx
│   └── Disclaimer.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── stripe.ts
│   ├── entitlements.ts
│   ├── localStore.ts
│   ├── exercises.ts
│   ├── csv.ts
│   └── types.ts
└── middleware.ts
```

## License

MIT
