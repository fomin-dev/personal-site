"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  as?: "article" | "div" | "section" | "li" | "span";
  /** Stagger in milliseconds, for items revealed in a row. */
  delay?: number;
};

/** Scroll reveal that leaves server-rendered content visible without JavaScript. */
export function Reveal({ children, className = "", as = "div", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    // Content already on screen at load stays put rather than blinking out and back in.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    element.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "visible";
        observer.disconnect();
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;
  return <Tag ref={ref} className={className} style={style}>{children}</Tag>;
}
