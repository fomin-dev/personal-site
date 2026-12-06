import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACTS } from "@/lib/contacts";
import { NAV_ITEMS } from "@/lib/nav";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const contacts = useTranslations("contacts");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto overflow-hidden border-t border-line">
      <div className="container-x grid gap-12 pt-16 pb-10 sm:pt-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,0.7fr)]">
        <div>
          <p className="label">{t("ctaEyebrow")}</p>
          <p className="section-title mt-5 max-w-[16ch]">{t("ctaTitle")}</p>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
            {nav("cta")} <span aria-hidden="true" className="btn-arrow">↗</span>
          </a>
        </div>
        <nav aria-label={t("navLabel")}>
          <ul className="grid gap-1">
            {NAV_ITEMS.map((id) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-ink">{nav(id)}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start gap-1">
          <p className="sr-only">{t("contactsLabel")}</p>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-ink">{contacts("telegramLabel")} <span className="mono ml-2 text-sm">{CONTACTS.telegramHandle}</span></a>
          <a href={CONTACTS.viberUrl} className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-ink">{contacts("viberLabel")}</a>
          <a href={CONTACTS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-ink">{contacts("whatsappLabel")}</a>
          <div className="mt-4 -ml-2"><LanguageSwitcher ariaLabel={t("languageLabel")} /></div>
        </div>
      </div>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-muted">
        <p>© {year} Fomin · {t("tagline")}</p>
        <a href="#top" className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-ink">{t("backToTop")} <span aria-hidden="true">↑</span></a>
      </div>

      <div className="container-x" aria-hidden="true">
        <p className="footer-wordmark">fomin<span>.</span></p>
      </div>
    </footer>
  );
}
