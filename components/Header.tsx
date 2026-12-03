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
  const th = useTranslations("header");
  const [active, setActive] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let savedTheme: string | null = null;
    try {
      savedTheme = window.localStorage.getItem("fomin-theme");
    } catch {
      // Keep the system theme when browser storage is unavailable.
    }

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const nextTheme =
      savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemTheme;

    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem("fomin-theme", nextTheme);
    } catch {
      // The switch still works for this page when storage is unavailable.
    }
    setTheme(nextTheme);
  };

  const linkClass = (id: string) =>
    "inline-flex min-h-11 items-center link-underline transition-colors " +
    (active === id ? "text-red" : "hover:text-ink");
  const getLinkLabel = (key: (typeof NAV_ITEMS)[number]["key"]) =>
    key === "portfolio" ? th("portfolio") : t(key);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:gap-4 sm:px-8 sm:py-4">
        <a href="#top" aria-label={t("backToTop")} className="inline-flex min-h-11 shrink-0 items-center">
          <Logo className="text-lg sm:text-xl" />
        </a>

        <nav
          aria-label={t("mainLabel")}
          className="hidden items-center gap-4 text-sm font-medium text-muted xl:flex"
        >
          {NAV_ITEMS.map(({ id, key }) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              className={linkClass(id)}
            >
              {getLinkLabel(key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <LanguageSwitcher className="hidden lg:flex" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={th("themeToggle")}
            aria-pressed={theme === "dark"}
            title={th("themeToggle")}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line text-muted transition-colors hover:border-red hover:text-red active:bg-paper-2"
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
              </svg>
            )}
          </button>
          <a
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center bg-ink px-3 py-2 text-xs font-semibold text-paper transition-colors hover:bg-red sm:px-4 sm:text-sm"
          >
            {t("cta")}
          </a>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-line px-4 sm:px-8 xl:hidden">
        <nav
          aria-label={t("sectionsLabel")}
          className="no-scrollbar -mx-1 flex min-w-0 flex-1 items-center gap-3 overflow-x-auto px-1 text-xs font-semibold uppercase tracking-wide text-muted"
        >
          {NAV_ITEMS.map(({ id, key }) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              className={
                "relative inline-flex min-h-11 shrink-0 items-center whitespace-nowrap px-1 transition-colors " +
                (active === id
                  ? "text-red after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-red"
                  : "hover:text-ink")
              }
            >
              {getLinkLabel(key)}
            </a>
          ))}
        </nav>
        <LanguageSwitcher className="shrink-0 lg:hidden" />
      </div>
    </header>
  );
}
