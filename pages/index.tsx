import Head from "next/head";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";
import { Megaphone, Shuffle, Users, LineChart, ShieldCheck, Rocket, ServerCog, Database, Wallet } from "lucide-react";

export default function Home() {
  const paymentsEnabled = process.env.NEXT_PUBLIC_ENABLE_PAYMENTS === "true";
  return (
    <>
      <Head>
        <title>AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-0 text-[var(--foreground)]">
          {/* Hero - full bleed */}
          <section className="relative overflow-hidden pt-28 pb-20">
            {/* animated beams */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-emerald-500/30 blur-3xl animate-blob" />
              <div className="absolute -bottom-20 -right-24 h-96 w-96 rounded-full bg-lime-500/25 blur-3xl animate-blob-delayed" />
              <div className="absolute top-1/3 left-1/4 h-px w-[120%] -translate-x-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-2" />
              <div className="absolute top-1/2 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent -rotate-1" />
            </div>

            <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Buy back your attention, per page.
            </h1>
              <p className="mx-auto text-lg md:text-xl text-[var(--muted)] max-w-3xl mb-10">
              Pay pennies. Support the site. No tracking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button>Install extension</Button>
                </Link>
              <Link href="/demo">
                <Button variant="secondary">Try the live demo</Button>
                </Link>
              </div>
              {!paymentsEnabled && (
                <p className="mt-8 text-sm text-[var(--muted)]">Demo mode is active — premium features are unlocked.</p>
              )}
            </div>
          </section>

          {/* How it works */}
          <section className="mt-12 md:mt-24 px-6 md:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-center">How AdSwap works</h2>
            <p className="text-[var(--muted)] text-center mt-2 max-w-3xl mx-auto">
              Add $ to your balance, click “Remove ads” on partner pages, and the publisher gets paid automatically.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-emerald-500 to-lime-500 flex items-center justify-center mb-4">
                  <Megaphone className="h-5 w-5" />
                </div>
                <h3 className="font-medium mb-2">Top up your balance</h3>
                <p className="text-sm text-[var(--muted)]">
                  Add a few dollars via Stripe. Your balance only moves when you choose to hide ads.
                </p>
              </div>
              <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-emerald-500 to-lime-500 flex items-center justify-center mb-4">
                  <Shuffle className="h-5 w-5" />
                </div>
                <h3 className="font-medium mb-2">Click “Remove ads”</h3>
                <p className="text-sm text-[var(--muted)]">
                  On partner sites, a small chip appears. Confirm to unlock ad‑free for hours on that domain.
                </p>
              </div>
              <div className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-emerald-500 to-lime-500 flex items-center justify-center mb-4">
                  <LineChart className="h-5 w-5" />
                </div>
                <h3 className="font-medium mb-2">Publisher gets paid</h3>
                <p className="text-sm text-[var(--muted)]">
                  We pay publishers monthly based on your passes. You keep full control and privacy.
                </p>
              </div>
            </div>
          </section>

          {/* Technical overview */}
          <section className="mt-16 md:mt-24 px-6 md:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-center">What happens behind the scenes</h2>
            <p className="text-[var(--muted)] text-center mt-2 max-w-4xl mx-auto">
              AdSwap is a thin orchestration layer: the client chip triggers a small serverless call that records a
              domain pass, optionally charges Stripe, and returns a signed decision that the page (or extension) uses to
              hide ad slots — while the publisher still gets paid.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-10">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="h-10 w-10 rounded-lg bg-[var(--surface-strong)] flex items-center justify-center mb-4 animate-float">
                  <ServerCog className="h-5 w-5" />
                </div>
                <h3 className="font-medium mb-2">Runtime</h3>
                <ul className="text-sm text-[var(--muted)] list-disc list-inside">
                  <li>Next.js (Pages) on Vercel</li>
                  <li>API routes: `/api/create-checkout-session`, `/api/stripe-webhook`</li>
                  <li>Stripe Checkout + webhooks (toggleable in demo mode)</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="h-10 w-10 rounded-lg bg-[var(--surface-strong)] flex items-center justify-center mb-4 animate-float">
                  <Database className="h-5 w-5" />
                </div>
                <h3 className="font-medium mb-2">Data</h3>
                <pre className="text-xs whitespace-pre-wrap text-[var(--foreground)] opacity-80 bg-[var(--surface)] rounded p-4 border border-[var(--border)]">
{`profiles(id uuid, is_premium boolean, stripe_customer_id text)
passes(id uuid, user_id uuid, domain text, expires_at timestamptz, amount_cents int, status text)
transactions(id uuid, user_id uuid, stripe_event_id text, amount_cents int, kind text)`}
                </pre>
                <p className="text-xs mt-2 text-[var(--muted)]">Note: In demo, passes are granted without Stripe.</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="h-10 w-10 rounded-lg bg-[var(--surface-strong)] flex items-center justify-center mb-4 animate-float">
                  <Wallet className="h-5 w-5" />
                </div>
                <h3 className="font-medium mb-2">Privacy</h3>
                <ul className="text-sm text-[var(--muted)] list-disc list-inside">
                  <li>No URL storage — domains only (hashed+salted)</li>
                  <li>No cross‑site tracking; opt‑in chip per domain</li>
                  <li>Publisher payouts are aggregated monthly</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Docs preview */}
          <section className="mt-16 md:mt-24 px-6 md:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-center">Read the deep dive</h2>
            <p className="text-[var(--muted)] text-center mt-2 max-w-4xl mx-auto">Peek at the internals — runtime, data model, payments, privacy.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
              <Link href="/docs#runtime" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:bg-[var(--surface-strong)] transition">
                <h3 className="font-medium mb-2">Runtime & Hosting</h3>
                <p className="text-sm text-[var(--muted)]">Next.js API routes on Vercel, Stripe SDK, Supabase admin client.</p>
              </Link>
              <Link href="/docs#data" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:bg-[var(--surface-strong)] transition">
                <h3 className="font-medium mb-2">Data Model</h3>
                <p className="text-sm text-[var(--muted)]">Profiles today; passes and transactions for domain entitlements.</p>
              </Link>
              <Link href="/docs#privacy" className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:bg-[var(--surface-strong)] transition">
                <h3 className="font-medium mb-2">Privacy & Security</h3>
                <p className="text-sm text-[var(--muted)]">No URL storage, domain hashing, signed decisions, idempotent webhooks.</p>
              </Link>
            </div>
            <div className="text-center mt-8">
              <Link href="/docs"><Button>Open full documentation</Button></Link>
            </div>
          </section>

          {/* Request/response sketch */}
          <section className="mt-16 md:mt-24 px-6 md:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-center">Flow sketch</h2>
            <div className="max-w-4xl mx-auto mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <pre className="text-xs md:text-sm text-[var(--foreground)] opacity-80 whitespace-pre-wrap">
{`Reader clicks chip → POST /api/create-checkout-session { userId, domain }
  if ENABLE_PAYMENTS=false: upsert pass(userId, domain, expires_at)
  else: create Stripe Checkout (mode=payment or subscription)
  → return { url } or { demo: true }

Stripe → /api/stripe-webhook (checkout.session.completed | invoice.payment_succeeded)
  → mark pass active; record transaction; update publisher accrual bucket

Extension / page → reads signed decision and hides ad slots for the domain until expires_at
  → leak detected? extend or refund via small credit`}
              </pre>
            </div>
          </section>

          {/* Why AdSwap */}
          <section className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-5 px-6 md:px-8">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="h-10 w-10 rounded-lg bg-[var(--surface-strong)] flex items-center justify-center mb-4">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-medium mb-2">Audience aligned</h3>
              <p className="text-sm text-[var(--muted)]">Partner with brands your users already love. Reach more people who actually convert.</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="h-10 w-10 rounded-lg bg-[var(--surface-strong)] flex items-center justify-center mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-medium mb-2">Fair and transparent</h3>
              <p className="text-sm text-[var(--muted)]">Agree on slots and timelines. Both sides deliver — no middle‑men or ad‑network surprises.</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="h-10 w-10 rounded-lg bg-[var(--surface-strong)] flex items-center justify-center mb-4">
                <Rocket className="h-5 w-5" />
              </div>
              <h3 className="font-medium mb-2">Zero incremental spend</h3>
              <p className="text-sm text-[var(--muted)]">Grow faster by trading attention, not budget. Perfect for lean teams and indie products.</p>
            </div>
          </section>

          {/* CTA */}
          <section className="mt-16 md:mt-24 text-center px-6 md:px-8 pb-24">
            <h2 className="text-2xl md:text-3xl font-semibold">Ready to run your first swap?</h2>
            <p className="text-[var(--muted)] mt-2 max-w-2xl mx-auto">
              Create an ad space in minutes and get matched today. You can start in demo mode and enable payments later.
            </p>
            <div className="mt-6 flex justify-center">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/demo">
                  <Button>Open live demo</Button>
                </Link>
                <Link href="/docs">
                  <Button variant="secondary">Read the deep dive</Button>
                </Link>
              </div>
        </div>
          </section>
      </main>
      </Layout>
    </>
  );
}
