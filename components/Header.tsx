"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";
import { TelegramIcon, ViberIcon, WhatsAppIcon } from "./icons";

type Fact = { value: string; label: string };

const NAV_ITEMS = [
  { id: "services", key: "services", count: "04" },
  { id: "portfolio", key: "portfolio", count: "04" },
  { id: "process", key: "process", count: "04" },
  { id: "why", key: "why", count: "04" },
  { id: "faq", key: "faq", count: "06" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const hero = useTranslations("hero");
  const contacts = useTranslations("contacts");
  const [active, setActive] = useState<string | null>(null);
  const facts = hero.raw("facts") as Fact[];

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

  const getLinkLabel = (key: (typeof NAV_ITEMS)[number]["key"]) =>
    key === "portfolio" ? t("portfolio") : t(key);

  const renderNav = (mobile = false) => (
    <nav
      aria-label={mobile ? t("sectionsLabel") : t("mainLabel")}
      className={mobile ? "site-mobile-nav no-scrollbar" : "site-desktop-nav"}
    >
      {NAV_ITEMS.map(({ id, key, count }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          className={`site-nav-link ${active === id ? "is-active" : ""}`}
        >
          <span>{getLinkLabel(key)}</span><sup>{count}</sup>
        </a>
      ))}
    </nav>
  );

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="site-header-inner mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
        <div className="site-header-brand flex shrink-0 items-center gap-4">
          <a href="#top" aria-label={t("backToTop")} className="inline-flex items-center">
            <Logo className="text-[1.35rem] sm:text-2xl" />
          </a>
          <div className="site-header-stats" aria-label={hero("eyebrow")}>
            {[facts[0], facts[2]].map((fact) => (
              <span key={fact.label} className="site-header-stat">
                <b>{fact.value}</b><small>{fact.label}</small>
              </span>
            ))}
          </div>
        </div>
        {renderNav()}
        <div className="site-header-tools flex shrink-0 items-center">
          <div className="site-social-links" aria-label={contacts("eyebrow")}>
            <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label={contacts("telegramLabel")} title={contacts("telegramLabel")} className="site-social-link"><TelegramIcon className="h-3.5 w-3.5" /></a>
            <a href={CONTACTS.viberUrl} target="_blank" rel="noopener noreferrer" aria-label={contacts("viberLabel")} title={contacts("viberLabel")} className="site-social-link"><ViberIcon className="h-3.5 w-3.5" /></a>
            <a href={CONTACTS.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={contacts("whatsappLabel")} title={contacts("whatsappLabel")} className="site-social-link"><WhatsAppIcon className="h-3.5 w-3.5" /></a>
          </div>
          <LanguageSwitcher className="site-header-languages" />
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label={t("cta")} title={t("cta")} className="site-header-cta inline-flex items-center justify-center border border-red text-ink transition-colors hover:bg-red hover:text-paper">
            <span className="site-header-cta-label">{t("cta")}</span><span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="site-mobile-nav-shell">{renderNav(true)}</div>
    </header>
  );
}
