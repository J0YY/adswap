import Head from "next/head";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";

export default function Docs() {
  return (
    <>
      <Head>
        <title>Architecture Deep Dive — AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="text-[var(--foreground)] px-6 md:px-8 py-12 max-w-6xl mx-auto">
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold">Architecture Deep Dive</h1>
            <p className="text-[var(--muted)] mt-2 max-w-3xl">
              A detailed walkthrough of the runtime, data model, request flows, Stripe integration, privacy model, and
              operational considerations for AdSwap.
            </p>
          </header>

          <nav className="grid md:grid-cols-2 gap-3 mb-10 text-[var(--foreground)] opacity-80">
            <a href="#runtime" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Runtime & Hosting</a>
            <a href="#data" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Data Model</a>
            <a href="#flows" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Primary Flows</a>
            <a href="#payments" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Payments & Webhooks</a>
            <a href="#privacy" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Privacy & Security</a>
            <a href="#ops" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Ops: Envs, Observability</a>
            <a href="#publisher" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Publisher Integration</a>
            <a href="#extension" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:bg-[var(--surface-strong)] transition-transform hover:-translate-y-0.5">Extension Behavior</a>
          </nav>

          <section id="runtime" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Runtime & Hosting</h2>
            <ul className="list-disc list-inside text-[var(--foreground)] opacity-80 space-y-1">
              <li>Next.js (Pages Router) on Vercel — unified front-end and API routes.</li>
              <li>API routes of note: <code className="text-[var(--foreground)]">/api/create-checkout-session</code>, <code className="text-[var(--foreground)]">/api/stripe-webhook</code>.</li>
              <li>Supabase (Postgres, Auth) for users, profiles and future pass/accounting tables.</li>
              <li>Stripe Checkout for funding/passes; Stripe webhooks for authoritative state.</li>
              <li>Payment toggle: <code>ENABLE_PAYMENTS</code> and <code>NEXT_PUBLIC_ENABLE_PAYMENTS</code> switch between demo and real mode.</li>
            </ul>
          </section>

          <section id="data" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Data Model</h2>
            <p className="text-[var(--muted)] mb-3">Current tables and proposed extensions:</p>
            <pre className="text-xs whitespace-pre-wrap bg-[var(--surface)] rounded border border-[var(--border)] p-4 text-[var(--foreground)] opacity-80">
{`profiles (
  id uuid primary key references auth.users(id),
  is_premium boolean not null default false,
  stripe_customer_id text unique
)

-- Proposed for passes & accounting (not required for demo)
passes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain text not null,
  expires_at timestamptz not null,
  amount_cents int not null default 5,
  status text not null default 'active'
)

transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  stripe_event_id text,
  amount_cents int not null,
  kind text not null -- 'charge' | 'refund' | 'adjustment'
)`}
            </pre>
            <p className="mt-2 text-[var(--muted)]">Domains should be stored hashed+salted; only prefixes for matching if needed.</p>
          </section>

          <section id="flows" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Primary Flows</h2>
            <ol className="list-decimal list-inside text-[var(--foreground)] opacity-80 space-y-2">
              <li><strong>Top‑up</strong>: User funds balance via Stripe Checkout; webhook writes <code>transactions</code>.</li>
              <li><strong>Chip → Pass</strong>: Clicking chip requests a pass for <em>domain</em>. In demo, the API grants immediately; in prod it verifies balance/creates a charge.</li>
              <li><strong>Decision</strong>: Server returns a signed decision (domain, expiry). Client hides ad slots; extension stores expiry locally.</li>
              <li><strong>Payouts</strong>: Stripe events accumulate per publisher; periodic job aggregates into payout reports.</li>
            </ol>
            <pre className="text-xs whitespace-pre-wrap bg-[var(--surface)] rounded border border-[var(--border)] p-4 text-[var(--foreground)] opacity-80 mt-3">
{`POST /api/create-checkout-session { userId, domain? }
  if ENABLE_PAYMENTS=false => grant pass directly
  else => stripe.checkout.sessions.create(...)

Webhook /api/stripe-webhook
  checkout.session.completed => record transaction, optionally grant initial pass
  invoice.payment_succeeded  => renew subscriptions/credits
  customer.subscription.*    => sync entitlement state`}
            </pre>
          </section>

          <section id="payments" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Payments & Webhooks</h2>
            <ul className="list-disc list-inside text-[var(--foreground)] opacity-80 space-y-1">
              <li>Stripe Checkout for one‑off funding or subscriptions (credits).</li>
              <li>Webhooks: <code>checkout.session.completed</code>, <code>invoice.payment_succeeded</code>, <code>customer.subscription.deleted</code>.</li>
              <li>All updates occur server‑side via the Supabase admin client using the service role key.</li>
              <li>Demo mode short‑circuits Stripe and marks profiles/passes directly.</li>
            </ul>
          </section>

          <section id="privacy" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Privacy & Security</h2>
            <ul className="list-disc list-inside text-[var(--foreground)] opacity-80 space-y-1">
              <li>No URL storage; only domains (normalized), optionally hashed with per‑env salts.</li>
              <li>No cross‑site tracking; decisions are domain‑scoped and time‑boxed.</li>
              <li>Signed decisions (JWT or HMAC) to prevent tampering; extension validates before hiding slots.</li>
              <li>Publishers receive only aggregated accruals; no reader identity is shared.</li>
              <li>Rate limiting on API routes (IP + user) to prevent abuse; idempotent webhook handlers.</li>
            </ul>
          </section>

          <section id="ops" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Operations: Environments & Observability</h2>
            <ul className="list-disc list-inside text-white/80 space-y-1">
              <li>Environments via <code>.env(.local)</code> and Vercel envs; secrets never exposed client‑side.</li>
              <li>Structured logs in API routes; webhook logs include event IDs to ensure exactly‑once behavior.</li>
              <li>Health: simple <code>/api/hello</code> plus Stripe webhook signature checks.</li>
              <li>Backfill scripts: SQL in <code>supabase/</code> for schema, future migrations for <code>passes</code>/<code>transactions</code>.</li>
            </ul>
          </section>

          <section id="publisher" className="mb-12">
            <h2 className="text-2xl font-semibold mb-3">Publisher Integration</h2>
            <p className="text-[var(--muted)] mb-2">A minimal script to render the chip and receive decisions.</p>
            <pre className="text-xs whitespace-pre-wrap bg-[var(--surface)] rounded border border-[var(--border)] p-4 text-[var(--foreground)] opacity-80">
{`<script>
  (async function(){
    const domain = location.hostname.replace(/^www\./,'');
    // render chip (or use the extension if installed)
    // call your backend to request a decision; respect expiry
  })();
</script>`}
            </pre>
            <p className="mt-2 text-[var(--muted)]">The extension supersedes the script when present to avoid duplication.</p>
          </section>

          <section id="extension" className="mb-16">
            <h2 className="text-2xl font-semibold mb-3">Extension Behavior</h2>
            <ul className="list-disc list-inside text-[var(--foreground)] opacity-80 space-y-1">
              <li>Renders a chip only on partner domains (or optional advanced mode).</li>
              <li>On confirm: requests a signed pass; stores expiry; triggers a gentle reload to avoid flicker.</li>
              <li>Observes the DOM for ad leaks; extends pass time or triggers small refunds when detected.</li>
              <li>Popup shows active passes with countdown, top‑up shortcuts, and receipts.</li>
            </ul>
          </section>
        </main>
      </Layout>
    </>
  );
}


