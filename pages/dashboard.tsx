import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

type Profile = {
  id: string;
  is_premium: boolean | null;
};

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const paymentsEnabled = process.env.NEXT_PUBLIC_ENABLE_PAYMENTS === "true";

  useEffect(() => {
    const init = async () => {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const session = sessionData.session;
      if (!session) {
        router.replace("/login");
        return;
      }
      setEmail(session.user.email ?? null);

      // Fetch or initialize profile
      const { data: existingProfile } = await getSupabaseBrowserClient()
        .from("profiles")
        .select("id,is_premium")
        .eq("id", session.user.id)
        .maybeSingle();

      setProfile(
        existingProfile ?? {
          id: session.user.id,
          is_premium: process.env.NEXT_PUBLIC_ENABLE_PAYMENTS === "true" ? false : true,
        },
      );
      setLoading(false);
    };
    init();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen max-w-3xl mx-auto px-6">
        <Navbar />
        <main className="py-12">Loading...</main>
      </div>
    );
  }

  const isPremium = profile?.is_premium || !paymentsEnabled;

  return (
    <>
      <Head>
        <title>Dashboard - AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-16 text-white">
          <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
          <p className="text-white/70 mb-8">Signed in as {email}</p>

          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-5 mb-8">
            <p className="font-medium">Plan</p>
            <p className="text-sm text-white/70">
              {isPremium ? "Premium" : "Free"}
              {!paymentsEnabled && <span className="ml-2 text-amber-300/90">(Demo mode)</span>}
            </p>
          </div>

          {!isPremium && paymentsEnabled && (
            <Link href="/upgrade">
              <Button>Upgrade to Premium</Button>
            </Link>
          )}

          <section className="mt-12 grid gap-4">
            <h2 className="text-xl font-semibold">Your app features</h2>
            <ul className="list-disc list-inside text-white/80">
              <li>Create and manage your ad spaces</li>
              <li>Find partners to swap placements</li>
              <li>
                {isPremium
                  ? "Premium analytics and priority placement"
                  : "Upgrade to unlock premium analytics"}
              </li>
            </ul>
          </section>
        </main>
      </Layout>
    </>
  );
}


