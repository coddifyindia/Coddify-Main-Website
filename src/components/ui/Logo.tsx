import { mark, wordmark } from "@/components/ui/logo-shapes";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={mark.viewBox} aria-hidden="true" className={cn("h-8 w-auto shrink-0", className)}>
      <defs>
        {/* userSpaceOnUse: one gradient runs across the ring and the dot together. */}
        <linearGradient id="coddify-mark" gradientUnits="userSpaceOnUse" x1="16" y1="8" x2="70" y2="92">
          {mark.gradient.map((stop) => (
            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
          ))}
        </linearGradient>
      </defs>
      <path
        d={mark.ring}
        fill="none"
        stroke="url(#coddify-mark)"
        strokeWidth={mark.ringWidth}
        strokeLinecap="round"
      />
      <circle {...mark.dot} fill="url(#coddify-mark)" />
    </svg>
  );
}

/** The mark beside the CODDIFY lettering. Decorative: name the link or heading around it. */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <svg
        viewBox={wordmark.viewBox}
        aria-hidden="true"
        className={cn("h-3.5 w-auto shrink-0", tone === "dark" ? "text-brand-ink-900" : "text-white")}
      >
        <g fill="none" stroke="currentColor" strokeWidth={wordmark.strokeWidth}>
          <path d={wordmark.c} />
          <circle {...wordmark.o} />
        </g>
        <path d={wordmark.ddif} fill="currentColor" fillRule="evenodd" />
        <path
          d={wordmark.y}
          className={tone === "dark" ? "fill-brand-violet-600" : "fill-brand-violet-400"}
        />
      </svg>
    </span>
  );
}
