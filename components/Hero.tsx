import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";

type Fact = { value: string; label: string };

export function Hero() {
  const t = useTranslations("hero");
  const lines = t("title").split("\n");
  const facts = t.raw("facts") as Fact[];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-16"
    >
      <div>
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mb-6">
          <p className="eyebrow-rule text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {t("eyebrow")}
          </p>
          <span className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-muted">
            <span aria-hidden="true" className="h-px w-5 bg-red" />
            {t("status")}
          </span>
        </div>

        <h1
          id="hero-title"
          className="font-display balance max-w-4xl text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-tight"
        >
          {lines.map((line, index) => (
            <span
              key={`${line}-${index}`}
              className={`block ${index === lines.length - 1 ? "text-red" : ""}`}
            >
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
          {t("subtitle")}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
          <a
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center bg-red px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-red-dim active:bg-red-dim sm:px-6 sm:text-base"
          >
            {t("ctaPrimary")}
          </a>
          <a
            href="#services"
            className="inline-flex min-h-12 items-center justify-center border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper active:bg-ink active:text-paper sm:px-6 sm:text-base"
          >
            {t("ctaSecondary")}
          </a>
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-4 border-t border-line pt-5 sm:gap-6 lg:grid-cols-1 lg:gap-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        {facts.map((fact, index) => (
          <div
            key={fact.label}
            className={`flex flex-col gap-1 lg:py-5 ${index > 0 ? "lg:border-t lg:border-line" : ""}`}
          >
            <dt className="font-display text-2xl font-semibold leading-none sm:text-3xl lg:text-4xl">
              {fact.value}
            </dt>
            <dd className="text-[10px] leading-snug text-muted sm:text-xs">
              {fact.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
