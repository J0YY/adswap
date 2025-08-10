import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      if (data.session) {
        router.push("/dashboard");
      } else {
        setMessage("Check your email to confirm your account.");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Sign up - AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-16 max-w-md mx-auto text-white">
          <h1 className="text-3xl font-semibold mb-6">Create your account</h1>
          <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur p-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="rounded px-3 py-2 bg-white/10 border border-white/10 placeholder:text-white/60 text-white"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="rounded px-3 py-2 bg-white/10 border border-white/10 placeholder:text-white/60 text-white"
            />
            <Button type="submit" loading={loading} className="mt-2">
              Sign up
            </Button>
          </form>
          {message && (
            <p className="mt-4 text-sm text-emerald-200/90 bg-emerald-500/10 border border-emerald-400/20 rounded p-3">
              {message}
            </p>
          )}
          {error && (
            <p className="mt-4 text-sm text-red-200/90 bg-red-500/10 border border-red-400/20 rounded p-3">
              {error}
            </p>
          )}
        </main>
      </Layout>
    </>
  );
}


