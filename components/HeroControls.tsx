"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

type Theme = "dark" | "light";
type DisplayType = "sans" | "serif";
type Spacing = "roomy" | "compact";
type Radius = "square" | "round";
type Grid = "quiet" | "strong";

function Icon({ name }: { name: "colour" | "type" | "spacing" | "radius" | "opacity" }) {
  if (name === "type") return <span className="hero-control-letter" aria-hidden="true">A</span>;
  if (name === "spacing") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4" /></svg>;
  }
  if (name === "radius") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19V5h14v14H5Z" /><path d="M5 11a6 6 0 0 1 6-6" /></svg>;
  }
  if (name === "opacity") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5c-2.5 3.3-6 7.2-6 10.4a6 6 0 0 0 12 0c0-3.2-3.5-7.1-6-10.4Z" /><path d="M9 14.5a3 3 0 0 0 3 3" /></svg>;
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.1a2 2 0 0 0 1.5-3.3 1.4 1.4 0 0 1 1.1-2.3H18a3 3 0 0 0 3-3c0-5.2-4-9.4-9-9.4Z" /><circle cx="7.5" cy="11" r=".8" fill="currentColor" /><circle cx="10" cy="7.5" r=".8" fill="currentColor" /><circle cx="15" cy="7.5" r=".8" fill="currentColor" /></svg>;
}

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return allowed.includes(value as T) ? value as T : fallback;
  } catch {
    return fallback;
  }
}

function store(key: string, value: string) {
  try { window.localStorage.setItem(key, value); } catch { /* The current page still updates. */ }
}

export function HeroControls() {
  const t = useTranslations("hero.controls");
  const [theme, setTheme] = useState<Theme>("dark");
  const [type, setType] = useState<DisplayType>("sans");
  const [spacing, setSpacing] = useState<Spacing>("roomy");
  const [radius, setRadius] = useState<Radius>("square");
  const [grid, setGrid] = useState<Grid>("quiet");

  useEffect(() => {
    const root = document.documentElement;
    const nextTheme = readStored("fomin-theme", ["dark", "light"] as const, "dark");
    const nextType = readStored("fomin-type", ["sans", "serif"] as const, "sans");
    const nextSpacing = readStored("fomin-spacing", ["roomy", "compact"] as const, "roomy");
    const nextRadius = readStored("fomin-radius", ["square", "round"] as const, "square");
    const nextGrid = readStored("fomin-grid", ["quiet", "strong"] as const, "quiet");
    root.dataset.theme = nextTheme;
    root.dataset.type = nextType;
    root.dataset.spacing = nextSpacing;
    root.dataset.radius = nextRadius;
    root.dataset.grid = nextGrid;
    window.requestAnimationFrame(() => {
      setTheme(nextTheme);
      setType(nextType);
      setSpacing(nextSpacing);
      setRadius(nextRadius);
      setGrid(nextGrid);
    });
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store("fomin-theme", next);
    setTheme(next);
  };
  const toggleType = () => {
    const next: DisplayType = type === "sans" ? "serif" : "sans";
    document.documentElement.dataset.type = next;
    store("fomin-type", next);
    setType(next);
  };
  const toggleSpacing = () => {
    const next: Spacing = spacing === "roomy" ? "compact" : "roomy";
    document.documentElement.dataset.spacing = next;
    store("fomin-spacing", next);
    setSpacing(next);
  };
  const toggleRadius = () => {
    const next: Radius = radius === "square" ? "round" : "square";
    document.documentElement.dataset.radius = next;
    store("fomin-radius", next);
    setRadius(next);
  };
  const toggleGrid = () => {
    const next: Grid = grid === "quiet" ? "strong" : "quiet";
    document.documentElement.dataset.grid = next;
    store("fomin-grid", next);
    setGrid(next);
  };

  return (
    <div className="hero-controls" role="group" aria-label={t("label")}>
      <button type="button" className="hero-control" aria-label={t("colour")} title={t("colour")} aria-pressed={theme === "light"} onClick={toggleTheme}><Icon name="colour" /></button>
      <button type="button" className="hero-control" aria-label={t("type")} title={t("type")} aria-pressed={type === "serif"} onClick={toggleType}><Icon name="type" /></button>
      <button type="button" className="hero-control" aria-label={t("spacing")} title={t("spacing")} aria-pressed={spacing === "compact"} onClick={toggleSpacing}><Icon name="spacing" /></button>
      <button type="button" className="hero-control" aria-label={t("radius")} title={t("radius")} aria-pressed={radius === "round"} onClick={toggleRadius}><Icon name="radius" /></button>
      <button type="button" className="hero-control" aria-label={t("opacity")} title={t("opacity")} aria-pressed={grid === "strong"} onClick={toggleGrid}><Icon name="opacity" /></button>
    </div>
  );
}
