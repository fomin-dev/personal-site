"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";

const NAV_ITEMS = [
  { id: "services", key: "services", count: "04" },
  { id: "portfolio", key: "portfolio", count: "04" },
  { id: "process", key: "process", count: "04" },
  { id: "why", key: "why", count: "04" },
  { id: "faq", key: "faq", count: "06" },
  { id: "contacts", key: "contacts", count: "03" },
] as const;

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
    </svg>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const hero = useTranslations("hero");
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
    window.requestAnimationFrame(() => setTheme(nextTheme));
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem("fomin-theme", nextTheme); } catch { /* The switch works for this page. */ }
    setTheme(nextTheme);
  };
  const getLinkLabel = (key: (typeof NAV_ITEMS)[number]["key"]) => key === "portfolio" ? t("portfolio") : t(key);

  const renderNav = (mobile = false) => (
    <nav aria-label={mobile ? t("sectionsLabel") : t("mainLabel")} className={mobile ? "site-mobile-nav no-scrollbar" : "site-desktop-nav"}>
      {NAV_ITEMS.map(({ id, key, count }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`site-nav-link ${active === id ? "is-active" : ""}`}>
          <span>{getLinkLabel(key)}</span><sup>{count}</sup>
        </a>
      ))}
      {mobile && <LanguageSwitcher className="ml-auto shrink-0" />}
    </nav>
  );

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="site-header-inner mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a href="#top" aria-label={t("backToTop")} className="inline-flex min-h-12 shrink-0 items-center"><Logo className="text-[1.35rem] sm:text-2xl" /></a>
        {renderNav()}
        <div className="site-header-tools flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="site-open-status hidden 2xl:inline-flex"><i className="status-dot" aria-hidden="true" />{hero("status")}</span>
          <LanguageSwitcher className="hidden xl:flex" />
          <button type="button" onClick={toggleTheme} aria-label={t("themeToggle")} aria-pressed={theme === "dark"} title={t("themeToggle")} className="site-icon-button inline-flex min-h-10 min-w-10 items-center justify-center border border-line text-muted transition-colors hover:border-red hover:text-red">
            <ThemeIcon dark={theme === "dark"} />
          </button>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="site-header-cta inline-flex min-h-10 items-center justify-center border border-red px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-red hover:text-paper sm:px-4 sm:text-xs">{t("cta")}<span className="ml-2 text-red" aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="site-mobile-nav-shell xl:hidden">{renderNav(true)}</div>
    </header>
  );
}
