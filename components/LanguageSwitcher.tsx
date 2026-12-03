import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const LABELS: Record<string, string> = {
  ru: "RU",
  uk: "UA",
  en: "EN",
};

export function LanguageSwitcher({
  className = "",
  ariaLabel,
}: {
  className?: string;
  ariaLabel?: string;
}) {
  const t = useTranslations("nav");
  const activeLocale = useLocale();

  return (
    <nav
      aria-label={ariaLabel ?? t("languageLabel")}
      className={`flex items-center gap-0.5 text-xs font-semibold tracking-wide ${className}`}
    >
      {routing.locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-0.5">
          <Link
            href="/"
            locale={locale}
            aria-current={locale === activeLocale ? "page" : undefined}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center px-2 transition-colors ${
              locale === activeLocale
                ? "text-red"
                : "text-muted hover:text-ink"
            }`}
          >
            {LABELS[locale]}
          </Link>
          {index < routing.locales.length - 1 && (
            <span aria-hidden="true" className="text-line">
              /
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
