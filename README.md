This is a Next.js full-stack app with Supabase Auth/DB and Stripe Checkout integration. It supports a payments toggle for demo mode.

## Getting Started

### 1) Configure environment

Copy `env.example` to `.env.local` and fill values:

```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID_PREMIUM=price_...
ENABLE_PAYMENTS=false
NEXT_PUBLIC_ENABLE_PAYMENTS=false
```

For demo mode set both `ENABLE_PAYMENTS` and `NEXT_PUBLIC_ENABLE_PAYMENTS` to `false`.

### 2) Supabase schema

Run the SQL in `supabase/01_profiles.sql` in your Supabase SQL editor to create the `profiles` table and RLS policies used by the app.

### 3) Stripe setup

- Create a Product and Price, copy the Price ID into `STRIPE_PRICE_ID_PREMIUM`.
- In the Stripe Dashboard or with the CLI, set your webhook to `POST {APP_URL}/api/stripe-webhook` and copy its signing secret to `STRIPE_WEBHOOK_SECRET`.

### 4) Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open http://localhost:3000.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

Key API routes:

- `POST /api/create-checkout-session` — creates a Stripe Checkout Session when `ENABLE_PAYMENTS=true`, or marks the user premium immediately in demo mode.
- `POST /api/stripe-webhook` — handles Stripe events to toggle premium status.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

Auth is powered by Supabase. The UI uses Tailwind CSS.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
