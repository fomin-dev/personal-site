"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { ViberIcon, WhatsAppIcon, TelegramIcon, CopyIcon, CheckIcon } from "./icons";
import { Reveal } from "./Reveal";

type CopyStatus = { key: string; status: "success" | "error" } | null;

export function Contacts() {
  const t = useTranslations("contacts");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>(null);

  const channels = [
    {
      key: "telegram",
      label: t("telegramLabel"),
      sub: CONTACTS.telegramHandle,
      copyValue: CONTACTS.telegramHandle,
      href: CONTACTS.telegramUrl,
      Icon: TelegramIcon,
    },
    {
      key: "viber",
      label: t("viberLabel"),
      sub: CONTACTS.phoneDisplay,
      copyValue: CONTACTS.phoneDisplay,
      href: CONTACTS.viberUrl,
      Icon: ViberIcon,
    },
    {
      key: "whatsapp",
      label: t("whatsappLabel"),
      sub: CONTACTS.phoneDisplay,
      copyValue: CONTACTS.phoneDisplay,
      href: CONTACTS.whatsappUrl,
      Icon: WhatsAppIcon,
    },
  ];

  const handleCopy = async (key: string, value: string) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable");
      }
      await navigator.clipboard.writeText(value);
      setCopyStatus({ key, status: "success" });
    } catch {
      setCopyStatus({ key, status: "error" });
    }

    window.setTimeout(() => {
      setCopyStatus((current) => (current?.key === key ? null : current));
    }, 2400);
  };

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal className="mb-10 max-w-2xl sm:mb-12">
        <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {t("eyebrow")}
        </p>
        <h2
          id="contacts-title"
          className="font-display balance text-3xl font-semibold leading-tight sm:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {t("text")}
        </p>
      </Reveal>

      <Reveal className="grid border-y border-line sm:grid-cols-3">
        {channels.map(({ key, label, sub, copyValue, href, Icon }) => {
          const status = copyStatus?.key === key ? copyStatus.status : null;
          const statusMessage =
            status === "success"
              ? t("copied")
              : status === "error"
                ? t("copyFailed")
                : "";

          return (
            <article
              key={key}
              className="grid grid-cols-[minmax(0,1fr)_3rem] gap-x-4 gap-y-3 border-b border-line py-5 sm:border-b-0 sm:border-r sm:px-5 sm:py-6 first:sm:pl-0 last:sm:border-r-0 last:sm:pr-0"
            >
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 min-w-0 items-center gap-4 text-ink transition-colors hover:text-red"
              >
                <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-red" />
                <span className="min-w-0">
                  <span className="block text-base font-semibold">{label}</span>
                  <span className="block truncate text-sm text-muted">{sub}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopy(key, copyValue)}
                aria-label={`${status === "success" ? t("copied") : t("copyHint")}: ${label}`}
                title={statusMessage || `${t("copyHint")}: ${label}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line text-muted transition-colors hover:border-red hover:text-red active:bg-paper-2"
              >
                {status === "success" ? (
                  <CheckIcon aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <CopyIcon aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
              <p
                className="col-span-2 min-h-5 text-xs text-muted"
                role="status"
                aria-live="polite"
              >
                {statusMessage}
              </p>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
