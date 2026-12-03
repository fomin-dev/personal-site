"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";

const NAV_ITEMS = [
  { id: "services", key: "services" },
  { id: "portfolio", key: "portfolio" },
  { id: "process", key: "process" },
  { id: "why", key: "why" },
  { id: "faq", key: "faq" },
  { id: "contacts", key: "contacts" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const [active, setActive] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.4;
        let current: string | null = null;
        for (const { id } of NAV_ITEMS) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= marker) current = id;
        }
        setActive(current);
      });
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    let savedTheme: string | null = null;
    try { savedTheme = window.localStorage.getItem("fomin-theme"); } catch { /* Keep dark default. */ }
    const nextTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem("fomin-theme", nextTheme); } catch { /* The switch works for this page. */ }
    setTheme(nextTheme);
  };
  const linkClass = (id: string) => "inline-flex min-h-11 items-center border-b px-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors " + (active === id ? "border-red text-red" : "border-transparent text-muted hover:text-ink");
  const getLinkLabel = (key: (typeof NAV_ITEMS)[number]["key"]) => key === "portfolio" ? t("portfolio") : t(key);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2 sm:gap-4 sm:px-8">
        <a href="#top" aria-label={t("backToTop")} className="inline-flex min-h-11 shrink-0 items-center"><Logo className="text-lg sm:text-xl" /></a>
        <nav aria-label={t("mainLabel")} className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map(({ id, key }) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={linkClass(id)}>{getLinkLabel(key)}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher className="hidden lg:flex" />
          <button type="button" onClick={toggleTheme} aria-label={t("themeToggle")} aria-pressed={theme === "dark"} title={t("themeToggle")} className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line text-muted transition-colors hover:border-red hover:text-red">
            {theme === "dark" ? <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" /></svg>}
          </button>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center bg-ink px-3 py-2 text-xs font-semibold text-paper transition-colors hover:bg-red sm:px-4 sm:text-sm">{t("cta")}</a>
        </div>
      </div>
      <div className="border-t border-line/70 xl:hidden">
        <nav aria-label={t("sectionsLabel")} className="no-scrollbar mx-auto flex max-w-6xl min-w-0 items-center gap-1 overflow-x-auto px-4 sm:px-8">
          {NAV_ITEMS.map(({ id, key }) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={"inline-flex min-h-10 shrink-0 items-center whitespace-nowrap border-b px-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors " + (active === id ? "border-red text-red" : "border-transparent text-muted hover:text-ink")}>{getLinkLabel(key)}</a>)}
          <LanguageSwitcher className="ml-auto shrink-0 lg:hidden" />
        </nav>
      </div>
    </header>
  );
}
