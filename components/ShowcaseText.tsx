import type { ReactNode } from "react";

/** Text column shared by every portfolio card. */
export function ShowcaseText({
  eyebrow,
  title,
  description,
  tags,
  tagsLabel,
  note,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  tagsLabel: string;
  note?: string;
  action: ReactNode;
}) {
  return (
    <div className="card-pad flex flex-col items-start">
      <p className="label is-accent">{eyebrow}</p>
      <h3 className="font-display balance mt-5 text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">{title}</h3>
      <p className="pretty mt-4 text-[0.9375rem] leading-relaxed text-muted sm:text-base">{description}</p>
      {tags.length ? (
        <ul className="tag-list mt-6" aria-label={tagsLabel}>
          {tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}
        </ul>
      ) : null}
      {note ? <p className="note mt-7">{note}</p> : null}
      <div className="mt-8 lg:mt-auto lg:pt-8">{action}</div>
    </div>
  );
}

export function ExternalButton({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn ${primary ? "btn-primary" : ""}`}>
      {children} <span aria-hidden="true" className="btn-arrow">↗</span>
    </a>
  );
}

export function BrowserBar({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="browser-bar">
      <span className="browser-dots" aria-hidden="true"><i /><i /><i /></span>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {aside}
    </div>
  );
}
