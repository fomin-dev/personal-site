"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";
import { NAV_ITEMS } from "@/lib/nav";
import { TelegramIcon, ViberIcon, WhatsAppIcon } from "./icons";

export function Header() {
  const t = useTranslations("nav");
  const contacts = useTranslations("contacts");
  const [active, setActive] = useState<string | null>(null);
  const progress = useRef<HTMLDivElement>(null);
  const mobileNav = useRef<HTMLElement>(null);

  // Keep the active section visible in the horizontally scrolling phone nav.
  useEffect(() => {
    const nav = mobileNav.current;
    const link = nav?.querySelector<HTMLElement>(".is-active");
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollTo({ left: Math.max(0, left), behavior: reduced ? "auto" : "smooth" });
  }, [active]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of NAV_ITEMS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const renderNav = (mobile = false) => (
    <nav ref={mobile ? mobileNav : undefined} aria-label={mobile ? t("sectionsLabel") : t("mainLabel")} className={mobile ? "site-mobile-nav no-scrollbar" : "site-desktop-nav"}>
      {NAV_ITEMS.map((id) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`site-nav-link ${active === id ? "is-active" : ""}`}>
          {t(id)}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="site-header">
      <div className="container-x site-header-inner">
        <a href="#top" aria-label={t("backToTop")} className="inline-flex min-h-11 items-center">
          <Logo className="text-[1.6rem]" />
        </a>
        {renderNav()}
        <div className="site-header-tools">
          <div className="header-socials items-center">
            <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label={contacts("telegramLabel")} title={contacts("telegramLabel")} className="icon-btn"><TelegramIcon className="h-4 w-4" /></a>
            <a href={CONTACTS.viberUrl} aria-label={contacts("viberLabel")} title={contacts("viberLabel")} className="icon-btn"><ViberIcon className="h-4 w-4" /></a>
            <a href={CONTACTS.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={contacts("whatsappLabel")} title={contacts("whatsappLabel")} className="icon-btn"><WhatsAppIcon className="h-4 w-4" /></a>
          </div>
          <LanguageSwitcher />
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" aria-label={t("cta")} className="btn btn-primary header-cta">
            <span className="header-cta-label">{t("cta")}</span><span aria-hidden="true" className="btn-arrow">↗</span>
          </a>
        </div>
      </div>
      {renderNav(true)}
      <div ref={progress} className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
