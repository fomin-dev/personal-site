"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

/** Each control flips one `data-*` attribute on <html>; the layout script restores them before paint. */
const CONTROLS = [
  { key: "theme", values: ["dark", "light"], pressed: "light", label: "colour" },
  { key: "type", values: ["sans", "serif"], pressed: "serif", label: "type" },
  { key: "spacing", values: ["roomy", "compact"], pressed: "compact", label: "spacing" },
  { key: "radius", values: ["round", "square"], pressed: "square", label: "radius" },
  { key: "grid", values: ["quiet", "strong"], pressed: "strong", label: "opacity" },
] as const;

type Key = (typeof CONTROLS)[number]["key"];
type State = Record<Key, string>;

const DEFAULTS: State = { theme: "dark", type: "sans", spacing: "roomy", radius: "round", grid: "quiet" };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ name, state }: { name: Key; state: State }) {
  if (name === "type") return <span className="hero-control-letter" aria-hidden="true">A</span>;
  if (name === "theme") {
    return state.theme === "light"
      ? <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      : <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" /></svg>;
  }
  if (name === "spacing") return <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4" /></svg>;
  if (name === "radius") {
    return state.radius === "square"
      ? <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M5 5h14v14H5Z" /></svg>
      : <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="5" /></svg>;
  }
  return <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true"><path d="M4 9h16M4 15h16M9 4v16M15 4v16" /></svg>;
}

const THEME_COLORS: Record<string, string> = { dark: "#0d0d0d", light: "#f4f2ed" };

function applySetting(key: Key, value: string) {
  document.documentElement.dataset[key] = value;
  if (key === "theme") document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[value]);
  try { window.localStorage.setItem(`fomin-${key}`, value); } catch { /* Private mode: the page still updates. */ }
}

export function HeroControls() {
  const t = useTranslations("hero.controls");
  const [state, setState] = useState<State>(DEFAULTS);

  useEffect(() => {
    const data = document.documentElement.dataset;
    const next = { ...DEFAULTS };
    for (const { key, values } of CONTROLS) {
      const value = data[key];
      if (value && (values as readonly string[]).includes(value)) next[key] = value;
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next.theme]);
    // Sync once with what the pre-paint script applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(next);
  }, []);

  const toggle = (key: Key, values: readonly string[]) => {
    const value = state[key] === values[0] ? values[1] : values[0];
    applySetting(key, value);
    setState((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="hero-controls" role="group" aria-label={t("label")}>
      {CONTROLS.map(({ key, values, pressed, label }) => (
        <button
          key={key}
          type="button"
          className="hero-control"
          aria-label={t(label)}
          title={t(label)}
          aria-pressed={state[key] === pressed}
          onClick={() => toggle(key, values)}
        >
          <Icon name={key} state={state} />
        </button>
      ))}
    </div>
  );
}
