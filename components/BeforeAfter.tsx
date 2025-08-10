import { useMemo, useState } from "react";

type Props = {
  className?: string;
};

export default function BeforeAfter({ className }: Props) {
  const [value, setValue] = useState(50);
  const clipStyle = useMemo(() => ({ clipPath: `inset(0 ${100 - value}% 0 0)` }), [value]);

  return (
    <div className={"relative w-full overflow-hidden rounded-xl border border-white/10 bg-black/40 " + (className || "")}> 
      {/* Before layer (ads visible) */}
      <div className="absolute inset-0 grid gap-4 p-6">
        <div className="h-6 w-40 rounded bg-white/10" />
        <div className="h-4 w-64 rounded bg-white/5" />
        <div className="h-64 rounded-lg border border-white/10 grid place-items-center text-white/60 text-xs">
          AD SLOT
        </div>
        <div className="grid gap-3">
          <div className="h-3 w-5/6 rounded bg-white/10" />
          <div className="h-3 w-3/4 rounded bg-white/10" />
          <div className="h-3 w-2/3 rounded bg-white/10" />
        </div>
        <div className="h-40 rounded-lg border border-white/10 grid place-items-center text-white/60 text-xs">
          AD SLOT
        </div>
      </div>

      {/* After layer (ads removed) */}
      <div className="absolute inset-0" style={clipStyle}>
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
        <div className="relative grid gap-4 p-6">
          <div className="h-6 w-40 rounded bg-white/20" />
          <div className="h-4 w-64 rounded bg-white/10" />
          <div className="h-64 rounded-lg bg-white/5" />
          <div className="grid gap-3">
            <div className="h-3 w-5/6 rounded bg-white/15" />
            <div className="h-3 w-3/4 rounded bg-white/15" />
            <div className="h-3 w-2/3 rounded bg-white/15" />
          </div>
          <div className="h-40 rounded-lg bg-white/5" />
        </div>
      </div>

      {/* Slider */}
      <div className="relative z-10 p-4">
        <input
          aria-label="Before after slider"
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(parseInt(e.target.value))}
          className="w-full accent-emerald-400"
        />
      </div>
    </div>
  );
}


