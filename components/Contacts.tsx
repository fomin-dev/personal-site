"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { ViberIcon, WhatsAppIcon, TelegramIcon, CopyIcon, CheckIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

type CopyStatus = { key: string; status: "success" | "error" } | null;

export function Contacts() {
  const t = useTranslations("contacts");
  const mobileCta = useTranslations("mobileCta");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>(null);
  const channels = [
    { key: "telegram", label: t("telegramLabel"), sub: CONTACTS.telegramHandle, href: CONTACTS.telegramUrl, external: true, Icon: TelegramIcon },
    { key: "viber", label: t("viberLabel"), sub: CONTACTS.phoneDisplay, href: CONTACTS.viberUrl, external: false, Icon: ViberIcon },
    { key: "whatsapp", label: t("whatsappLabel"), sub: CONTACTS.phoneDisplay, href: CONTACTS.whatsappUrl, external: true, Icon: WhatsAppIcon },
  ];
  const handleCopy = async (key: string, value: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API is unavailable");
      await navigator.clipboard.writeText(value);
      setCopyStatus({ key, status: "success" });
    } catch { setCopyStatus({ key, status: "error" }); }
    window.setTimeout(() => setCopyStatus((current) => (current?.key === key ? null : current)), 2400);
  };

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} titleId="contacts-title" lead={t("text")}>
          <p className="hero-status mt-5"><i className="status-dot" aria-hidden="true" />{mobileCta("hint")}</p>
        </SectionHead>
        <div className="grid gap-4 md:grid-cols-3">
          {channels.map(({ key, label, sub, href, external, Icon }, index) => {
            const status = copyStatus?.key === key ? copyStatus.status : null;
            const statusMessage = status === "success" ? t("copied") : status === "error" ? t("copyFailed") : "";
            return (
              <Reveal as="article" key={key} delay={index * 80} className="card flex flex-col">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex flex-1 flex-col gap-10 p-6 sm:p-8"
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[var(--r-inner)] bg-red/10 text-red"><Icon className="h-6 w-6" /></span>
                    <span aria-hidden="true" className="text-xl text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red">↗</span>
                  </span>
                  <span>
                    <span className="font-display block text-2xl font-semibold tracking-tight">{label}</span>
                    <span className="mono mt-1 block truncate text-sm text-muted">{sub}</span>
                  </span>
                </a>
                <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-2 sm:px-8">
                  <p className="min-h-5 text-xs text-muted" role="status" aria-live="polite">{statusMessage}</p>
                  <button
                    type="button"
                    onClick={() => void handleCopy(key, sub)}
                    aria-label={`${t("copyHint")}: ${label}`}
                    title={`${t("copyHint")}: ${label}`}
                    className="icon-btn"
                  >
                    {status === "success" ? <CheckIcon className="h-4 w-4 text-red" /> : <CopyIcon className="h-4 w-4" />}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
