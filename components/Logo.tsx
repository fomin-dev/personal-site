export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Fomin"
      className={`logo-mark font-display inline-flex whitespace-nowrap font-semibold tracking-[-0.085em] ${className}`}
    >
      <span className="logo-letter">f</span>
      <span className="logo-letter">o</span>
      <span className="logo-letter">m</span>
      <span className="logo-letter">i</span>
      <span className="logo-letter">n</span>
      <span className="logo-dot" aria-hidden="true">.</span>
    </span>
  );
}
