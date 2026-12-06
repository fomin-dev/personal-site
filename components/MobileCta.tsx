"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { TelegramIcon } from "./icons";

/** Sticky bottom bar on phones, shown after the hero leaves view. */
export function MobileCta() {
  const t = useTranslations("mobileCta");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const nearEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 600;
      setVisible(window.scrollY > window.innerHeight * 0.7 && !nearEnd);
    };

    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg transition-transform duration-500 ease-out md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={CONTACTS.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="btn btn-primary w-full"
      >
        <TelegramIcon aria-hidden="true" className="h-5 w-5" />
        {t("label")}
      </a>
      <p className="mt-2 text-center text-xs text-muted">{t("hint")}</p>
    </div>
  );
}
