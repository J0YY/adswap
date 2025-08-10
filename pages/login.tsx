import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Log in - AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-16 max-w-md mx-auto text-white">
          <h1 className="text-3xl font-semibold mb-6">Welcome back</h1>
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
              Log in
            </Button>
          </form>
          <p className="mt-4 text-sm text-gray-600">
            Don&apos;t have an account? {" "}
            <Link href="/signup" className="underline">
              Sign up
            </Link>
          </p>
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


