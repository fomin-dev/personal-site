import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Shared section header: mono eyebrow, large title, optional lead on the right. */
export function SectionHead({
  eyebrow,
  title,
  titleId,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  titleId?: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="section-head">
      <div>
        <p className="label">{eyebrow}</p>
        <h2 id={titleId} className="section-title">{title}</h2>
      </div>
      {lead || children ? (
        <div className="lg:justify-self-end">
          {lead ? <p className="section-lead">{lead}</p> : null}
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}
