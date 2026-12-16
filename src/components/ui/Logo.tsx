import { cn } from "@/lib/utils";

/**
 * Coddify logo: the "C with a dot" mark plus the spaced CODDIFY wordmark
 * (last letter in brand violet), redrawn as SVG/text from the brand logo.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn("size-8", className)}>
      <defs>
        <linearGradient id="coddify-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c58cf7" />
          <stop offset="55%" stopColor="#8a55e6" />
          <stop offset="100%" stopColor="#5b2fb8" />
        </linearGradient>
      </defs>
      <path
        d="M70 24 A35 35 0 1 0 70 76"
        fill="none"
        stroke="url(#coddify-mark)"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <circle cx="78" cy="50" r="8" fill="#7442db" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "text-lg font-semibold tracking-[0.22em]",
          tone === "dark" ? "text-brand-ink-900" : "text-white",
        )}
      >
        CODDIF
        <span className={tone === "dark" ? "text-brand-violet-600" : "text-brand-violet-400"}>Y</span>
      </span>
    </span>
  );
}
