import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Layout from "@/components/Layout";
import Button from "@/components/ui/Button";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

type Adspace = {
  id: string;
  owner_id: string;
  name: string;
  url: string | null;
  description: string | null;
  created_at: string;
};

export default function AdspacesPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [profilePremium, setProfilePremium] = useState<boolean>(false);
  const [adspaces, setAdspaces] = useState<Adspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const paymentsEnabled = process.env.NEXT_PUBLIC_ENABLE_PAYMENTS === "true";

  const canCreate = useMemo(() => {
    if (!paymentsEnabled) return true;
    if (profilePremium) return true;
    return adspaces.length < 1; // Free users: 1 adspace limit
  }, [paymentsEnabled, profilePremium, adspaces.length]);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    supabase.auth.getSession().then(async ({ data }) => {
      const session = data.session;
      if (!session) {
        router.replace("/login");
        return;
      }
      setUserId(session.user.id);

      // Load profile
      const { data: prof } = await supabase
        .from("profiles")
        .select("is_premium")
        .eq("id", session.user.id)
        .maybeSingle();
      const isPremium = prof?.is_premium || !paymentsEnabled;
      setProfilePremium(!!isPremium);

      // Load user's adspaces
      const { data: mySpaces } = await supabase
        .from("adspaces")
        .select("id, owner_id, name, url, description, created_at")
        .eq("owner_id", session.user.id)
        .order("created_at", { ascending: false });
      setAdspaces(mySpaces || []);
      setLoading(false);
    });
  }, [router, paymentsEnabled]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    if (!canCreate) {
      router.push("/upgrade");
      return;
    }
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("adspaces")
      .insert({ owner_id: userId, name, url: url || null, description: description || null })
      .select()
      .single();
    if (error) {
      alert(error.message || "Failed to create ad space");
      return;
    }
    setAdspaces((prev) => [data as unknown as Adspace, ...prev]);
    setName("");
    setUrl("");
    setDescription("");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this ad space?")) return;
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from("adspaces").delete().eq("id", id);
    if (error) {
      alert(error.message || "Failed to delete");
      return;
    }
    setAdspaces((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <>
      <Head>
        <title>AdSpaces - AdSwap</title>
      </Head>
      <Layout>
        <Navbar />
        <main className="py-16 text-white">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold">Your AdSpaces</h1>
            <Link href="/dashboard" className="text-sm underline text-white/80 hover:text-white">
              Back to dashboard
            </Link>
          </div>

          {paymentsEnabled && !profilePremium && (
            <p className="mb-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded p-3">
              Free plan: 1 ad space. Upgrade for unlimited.
            </p>
          )}

          <form onSubmit={handleCreate} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-6 mb-10 grid gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              required
              className="rounded px-3 py-2 bg-white/10 border border-white/10 placeholder:text-white/60 text-white"
            />
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="URL (optional)"
              className="rounded px-3 py-2 bg-white/10 border border-white/10 placeholder:text-white/60 text-white"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="rounded px-3 py-2 bg-white/10 border border-white/10 placeholder:text-white/60 text-white"
            />
            <Button type="submit" disabled={loading || !userId || !canCreate}>
              {canCreate ? "Create ad space" : "Upgrade to create more"}
            </Button>
          </form>

          {loading ? (
            <p>Loading...</p>
          ) : adspaces.length === 0 ? (
            <p className="text-white/70">No ad spaces yet.</p>
          ) : (
            <ul className="grid gap-4">
              {adspaces.map((s) => (
                <li key={s.id} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-white">{s.name}</p>
                      {s.url && (
                        <a className="text-sm underline text-emerald-300" href={s.url} target="_blank" rel="noreferrer">
                          {s.url}
                        </a>
                      )}
                    </div>
                    <Button variant="secondary" onClick={() => handleDelete(s.id)}>
                      Delete
                    </Button>
                  </div>
                  {s.description && (
                    <p className="text-sm text-white/70 mt-2">{s.description}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </main>
      </Layout>
    </>
  );
}


