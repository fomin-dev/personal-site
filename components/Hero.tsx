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
      className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14"
    >
      <div className="grid gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-center lg:gap-12">
        <div className="relative z-10">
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

        <aside
          aria-hidden="true"
          className="relative isolate min-h-[18rem] overflow-hidden border border-ink bg-ink text-paper sm:min-h-[25rem] lg:min-h-[31rem]"
        >
          <div className="absolute inset-0 opacity-[0.14]">
            <svg className="h-full w-full" aria-hidden="true">
              <defs>
                <pattern id="hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
          </div>
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-paper/20 sm:-right-20 sm:-top-20 sm:h-80 sm:w-80" />
          <div className="absolute -right-7 -top-7 h-48 w-48 rounded-full border border-paper/20 sm:-right-9 sm:-top-9 sm:h-64 sm:w-64" />
          <div className="absolute right-5 top-5 h-3 w-3 rounded-full bg-red sm:right-8 sm:top-8" />

          <div className="relative flex min-h-[18rem] flex-col justify-between p-5 sm:min-h-[25rem] sm:p-8 lg:min-h-[31rem]">
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/65 sm:text-xs">
                independent digital craft
              </span>
              <span className="font-mono text-xs text-paper/55">01 — 03</span>
            </div>

            <div className="relative py-7 sm:py-10">
              <p className="font-display text-[clamp(4.25rem,12vw,8rem)] font-semibold leading-[0.78] tracking-[-0.08em] sm:text-[8.5rem]">
                fomin<span className="text-red">.</span>
              </p>
              <div className="mt-5 flex items-center gap-3 sm:mt-7">
                <span className="h-px w-10 bg-red sm:w-14" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/70 sm:text-xs">
                  code with character
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t border-paper/25 pt-4 sm:pt-5">
              {["WEB", "TG BOT", "PYTHON"].map((item, index) => (
                <div key={item} className={index ? "border-l border-paper/25 pl-3 sm:pl-5" : ""}>
                  <span className="mb-1 block font-mono text-[9px] text-red sm:text-[10px]">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-paper/85 sm:text-xs">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <dl className="mt-9 grid grid-cols-3 border-y border-line sm:mt-12">
        {facts.map((fact, index) => (
          <div
            key={fact.label}
            className={`py-4 sm:py-5 ${index ? "border-l border-line pl-3 sm:pl-6" : ""} ${index < facts.length - 1 ? "pr-3 sm:pr-6" : ""}`}
          >
            <dt className="font-display text-2xl font-semibold leading-none sm:text-3xl lg:text-4xl">
              {fact.value}
            </dt>
            <dd className="mt-1 text-[10px] leading-snug text-muted sm:text-xs">
              {fact.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
