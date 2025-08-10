import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
};

export default function Button({ className, variant = "primary", loading, children, ...rest }: Props) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-shadow",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60",
        variant === "primary" &&
          "bg-gradient-to-r from-emerald-500 to-lime-500 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_6px_30px_-12px_rgba(16,185,129,0.60)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset,0_10px_40px_-10px_rgba(132,204,22,0.70)]",
        variant === "secondary" && "bg-white/10 text-white border border-white/10 hover:bg-white/15",
        variant === "ghost" && "text-white/80 hover:text-white",
        "disabled:opacity-60",
        className,
      )}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
      )}
      {children}
    </button>
  );
}


