import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    supabase.auth.getSession().then(({ data }) => setIsLoggedIn(!!data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });
    // Always enforce dark theme
    try {
      document.documentElement.classList.remove("theme-light");
      localStorage.removeItem("adswap_theme");
    } catch {}
    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <nav className="navbar w-full sticky top-0 z-20 backdrop-blur bg-[var(--surface-strong)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between py-4 text-[var(--foreground)]">
        <Link href="/" className="text-xl font-semibold">
          AdSwap
        </Link>
        <div className="flex gap-3 items-center">
          <Link href="/docs" className="text-sm px-3 py-1 rounded bg-[var(--surface)] hover:bg-[var(--surface-strong)] border border-[var(--border)]">
            Docs
          </Link>
        {isLoggedIn ? (
          <>
              <Link href="/adspaces" className="text-sm opacity-90 hover:opacity-100">
              AdSpaces
            </Link>
              <Link href="/dashboard" className="text-sm opacity-90 hover:opacity-100">
              Dashboard
            </Link>
              <button onClick={handleLogout} className="text-sm px-3 py-1 rounded bg-[var(--surface)] hover:bg-[var(--surface-strong)] border border-[var(--border)]">
              Logout
            </button>
          </>
        ) : (
          <>
              <Link href="/login" className="text-sm opacity-90 hover:opacity-100">
              Log in
            </Link>
              <Link href="/signup" className="text-sm px-3 py-1 rounded bg-gradient-to-r from-emerald-500 to-lime-500 text-white shadow hover:opacity-95">
              Sign up
            </Link>
          </>
        )}
        </div>
      </div>
    </nav>
  );
}


