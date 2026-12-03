"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";

const NAV_ITEMS = [
  { id: "services", key: "services" },
  { id: "process", key: "process" },
  { id: "why", key: "why" },
  { id: "faq", key: "faq" },
  { id: "contacts", key: "contacts" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const [active, setActive] = useState<string | null>(null);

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

  const linkClass = (id: string) =>
    `inline-flex min-h-11 items-center link-underline transition-colors ${active === id ? "text-red" : "hover:text-ink"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8 sm:py-4">
        <a href="#top" aria-label={t("backToTop")} className="inline-flex min-h-11 shrink-0 items-center">
          <Logo className="text-lg sm:text-xl" />
        </a>

        <nav
          aria-label={t("mainLabel")}
          className="hidden items-center gap-5 text-sm font-medium text-muted xl:flex"
        >
          {NAV_ITEMS.map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={linkClass(id)}
            >
              {t(key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <LanguageSwitcher className="hidden lg:flex" />
          <a
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center bg-ink px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-red sm:text-sm"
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
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`relative inline-flex min-h-11 shrink-0 items-center whitespace-nowrap px-1 transition-colors ${
                active === id
                  ? "text-red after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-red"
                  : "hover:text-ink"
              }`}
            >
              {t(key)}
            </a>
          ))}
        </nav>
        <LanguageSwitcher className="shrink-0 lg:hidden" />
      </div>
    </header>
  );
}
