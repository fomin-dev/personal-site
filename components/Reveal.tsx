import type { ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  as?: "article" | "div" | "section" | "li" | "span";
};

/** Lightweight semantic wrapper. Motion is intentionally omitted. */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
