import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";

type Fact = { value: string; label: string };

export function Hero() {
  const t = useTranslations("hero");
  const lines = t("title").split("\n");
  const facts = t.raw("facts") as Fact[];

  return (
    <section id="top" aria-labelledby="hero-title" className="hero-section mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
      <div className="hero-topline flex items-center justify-between gap-4 border-b border-line py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
        <span>INDEPENDENT DEVELOPMENT&nbsp; / &nbsp;FOMIN.DEV</span>
        <span className="flex items-center gap-2"><i className="status-dot" aria-hidden="true" />{t("status")}</span>
      </div>

      <div className="hero-stage relative isolate flex items-center justify-center overflow-hidden border-b border-line">
        <span className="hero-corner hero-corner-left">INDEX&nbsp; / &nbsp;001</span>
        <span className="hero-corner hero-corner-right">WEB · BOTS · SCRIPTS</span>
        <span className="hero-wordmark-text" aria-hidden="true">fomin<span>.</span></span>
        <span className="hero-side-note" aria-hidden="true">INDEPENDENT&nbsp; / &nbsp;2026</span>
        <span className="hero-baseline" aria-hidden="true"><i />KYIV&nbsp; · &nbsp;REMOTE</span>
      </div>

      <div className="hero-copy grid gap-7 border-b border-line py-7 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)] lg:items-end lg:gap-12 lg:py-12">
        <div>
          <p className="eyebrow-rule mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-muted sm:text-xs">{t("eyebrow")}</p>
          <h1 id="hero-title" className="balance max-w-4xl font-display text-[clamp(2rem,5.5vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.055em]">
            {lines.map((line, index) => <span key={`${line}-${index}`} className={`block ${index === lines.length - 1 ? "text-red" : ""}`}>{line}</span>)}
          </h1>
        </div>
        <div className="hero-intro lg:pb-1">
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t("subtitle")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="hero-primary inline-flex min-h-12 items-center justify-center gap-5 bg-red px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-red-dim">{t("ctaPrimary")}<span aria-hidden="true">↗</span></a>
            <a href="#services" className="inline-flex min-h-12 items-center justify-center border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-red hover:text-red">{t("ctaSecondary")}</a>
          </div>
        </div>
      </div>

      <dl className="hero-facts grid grid-cols-3 border-b border-line">
        {facts.map((fact, index) => (
          <div key={fact.label} className={`relative py-4 sm:py-6 ${index ? "border-l border-line pl-3 sm:pl-6" : ""} ${index < facts.length - 1 ? "pr-3 sm:pr-6" : ""}`}>
            <span className="hero-fact-rule" aria-hidden="true" />
            <dt className="font-display text-2xl font-semibold leading-none tracking-tight sm:text-3xl lg:text-4xl">{fact.value}</dt>
            <dd className="mt-2 max-w-[15rem] text-[10px] leading-snug text-muted sm:text-xs">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
