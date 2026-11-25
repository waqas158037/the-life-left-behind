type LogoMarkProps = {
  className?: string;
  /** Colour of the doorway; road and light use the gold accent */
  tone?: "ink" | "ivory";
  title?: string;
};

/** Minimal mark: a doorway with a road leading to a distant light. */
export function LogoMark({ className, tone = "ink", title }: LogoMarkProps) {
  const stroke = tone === "ivory" ? "var(--color-ivory)" : "var(--color-ink)";
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M16 56V27a16 16 0 0 1 32 0v29" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M24.5 56 31.2 33h1.6L39.5 56Z" fill="var(--color-gold)" />
      <circle cx="32" cy="26" r="2.6" fill="var(--color-gold)" />
    </svg>
  );
}

/** Mark + wordmark lockup used in the navbar and footer. */
export function Logo({ tone = "ink", className = "" }: { tone?: "ink" | "ivory"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      <LogoMark tone={tone} className="h-8 w-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="brand-title font-display text-[0.95rem] font-semibold tracking-[0.18em]">THE LIFE LEFT BEHIND</span>
      </span>
    </span>
  );
}
