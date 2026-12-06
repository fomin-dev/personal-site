export function Logo({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="Fomin" className={`logo-mark ${className}`}>
      fomin<span className="text-red">.</span>
    </span>
  );
}
