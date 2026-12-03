"use client";

import { useEffect, useId, type ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  as?: "article" | "div" | "section" | "li" | "span";
};

/** Scroll reveal that leaves server-rendered content visible without JavaScript. */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const id = useId();

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      element.dataset.reveal = "visible";
      return;
    }

    element.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "visible";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [id]);

  return <Tag id={id} data-reveal="static" className={className}>{children}</Tag>;
}
