import { PropsWithChildren } from "react";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(16,185,129,0.25)_0%,rgba(132,204,22,0.15)_35%,rgba(17,24,39,0.6)_100%)]" />
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px, 40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 50%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 50%, transparent 80%)",
        }}
      />
      {/* Content container (full-bleed) */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}


