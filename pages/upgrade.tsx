import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function Upgrade() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const paymentsEnabled = process.env.NEXT_PUBLIC_ENABLE_PAYMENTS === "true";

  useEffect(() => {
    getSupabaseBrowserClient().auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/login");
        return;
      }
      setUserId(data.session.user.id);
    });
  }, [router]);

  const handleUpgrade = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (data.demo) {
        router.push("/payment-success");
      } else if (data.url) {
        window.location.href = data.url as string;
      } else {
        alert("Unable to start checkout. Please try again.");
      }
    } catch {
      alert("Error starting checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Upgrade - AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-16 text-white">
          <h1 className="text-3xl font-semibold mb-2">Upgrade to Premium</h1>
          {!paymentsEnabled ? (
            <p className="text-amber-200/90 bg-amber-500/10 border border-amber-400/20 rounded p-3">
              Demo mode is active. Payments are disabled and premium features are
              unlocked without checkout.
            </p>
          ) : (
            <p className="text-white/70">
              Subscribe to Premium to unlock advanced analytics and priority placement.
            </p>
          )}

          <Button onClick={handleUpgrade} disabled={loading || !userId} className="mt-6" loading={loading}>
            {paymentsEnabled ? "Proceed to Checkout" : "Activate Premium (Demo)"}
          </Button>
        </main>
      </Layout>
    </>
  );
}


