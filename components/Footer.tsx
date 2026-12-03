import { useTranslations } from "next-intl";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";
import { Reveal } from "./Reveal";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="mt-auto border-t border-line">
      <Reveal className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-8">
        <div><Logo className="text-base" /><p className="mt-2 text-xs text-muted">{t("tagline")}</p></div>
        <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-11 items-center font-mono text-xs text-muted hover:text-red">{CONTACTS.telegramHandle} ↗</a>
        <div className="flex flex-col items-start gap-4 sm:items-end"><LanguageSwitcher ariaLabel={t("languageLabel")} /><p className="font-mono text-[9px] uppercase tracking-wide text-muted">{t("rights")}</p></div>
        <div className="border-t border-line pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:col-span-3">FOMIN / DIGITAL STUDIO <span className="float-right">KYIV · UA</span></div>
      </Reveal>
    </footer>
  );
}
