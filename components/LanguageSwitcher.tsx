import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const LABELS: Record<string, string> = { ru: "RU", uk: "UA", en: "EN" };
const NAMES: Record<string, string> = { ru: "Русский", uk: "Українська", en: "English" };

export function LanguageSwitcher({ className = "", ariaLabel }: { className?: string; ariaLabel?: string }) {
  const t = useTranslations("nav");
  const activeLocale = useLocale();

  return (
    <nav aria-label={ariaLabel ?? t("languageLabel")} className={`lang-switch ${className}`}>
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href="/"
          locale={locale}
          hrefLang={locale}
          lang={locale}
          title={NAMES[locale]}
          aria-current={locale === activeLocale ? "page" : undefined}
        >
          {LABELS[locale]}
        </Link>
      ))}
    </nav>
  );
}
