import { useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";

export default function FloatingChipDemo() {
  const [active, setActive] = useState(false);
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    if (!active || !expiresAt) return;
    const i = setInterval(() => {
      const ms = expiresAt.getTime() - Date.now();
      if (ms <= 0) {
        setActive(false);
        setExpiresAt(null);
        setTimeLeft("");
        clearInterval(i);
        return;
      }
      const hrs = Math.floor(ms / 3_600_000);
      const mins = Math.floor((ms % 3_600_000) / 60_000);
      setTimeLeft(`${hrs}h ${mins}m left`);
    }, 1000 * 30);
    return () => clearInterval(i);
  }, [active, expiresAt]);

  const chipText = useMemo(() => {
    if (!active) return "Remove ads — $0.05 for 8h";
    return `Ad‑free · ${timeLeft || "8h left"}`;
  }, [active, timeLeft]);

  const activate = () => {
    setConfirmOpen(false);
    setActive(true);
    const until = new Date(Date.now() + 8 * 60 * 60 * 1000);
    setExpiresAt(until);
    // in a real page we'd reload to remove ad slots; here we hide demo boxes via CSS class
    document.querySelectorAll("[data-demo-ad]").forEach((el) => el.classList.add("hidden"));
  };

  return (
    <>
      {/* Chip */}
      <button
        onClick={() => (!active ? setConfirmOpen(true) : null)}
        className="fixed right-4 bottom-4 z-30 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm px-4 py-2 shadow-lg backdrop-blur hover:bg-white/15"
        title="Publisher gets paid. No tracking."
      >
        {chipText}
      </button>

      {/* Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/60">
          <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-6 text-white">
            <h3 className="text-xl font-semibold mb-2">Buy back your attention</h3>
            <p className="text-white/70 text-sm">
              You’ll pay $0.05 for 8 hours of ad‑free reading on this domain. Publisher gets paid automatically.
            </p>
            <div className="mt-6 flex gap-3">
              <Button onClick={activate}>Confirm • Pay $0.05</Button>
              <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


