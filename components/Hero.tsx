import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";

type Fact = { value: string; label: string };

const routes = [
  { label: "WORK", href: "#portfolio", x: "7%", y: "23%" },
  { label: "SERVICES", href: "#services", x: "76%", y: "17%" },
  { label: "PROCESS", href: "#process", x: "5%", y: "72%" },
  { label: "ABOUT", href: "#why", x: "78%", y: "68%" },
  { label: "CONTACT", href: "#contacts", x: "42%", y: "86%" },
];

export function Hero() {
  const t = useTranslations("hero");
  const lines = t("title").split("\n");
  const facts = t.raw("facts") as Fact[];

  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-10">
      <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:text-[10px]">
        <span>FOMIN — INDEPENDENT DIGITAL STUDIO</span>
        <span className="flex items-center gap-2"><i className="status-dot" aria-hidden="true" />{t("status")}</span>
      </div>

      <figure className="hero-canvas relative isolate overflow-hidden border-y border-line" aria-label={t("title")}>
        <svg aria-hidden="true" className="hero-routes pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 520" preserveAspectRatio="none">
          <path d="M100 125H295L390 210H500 M900 105H710L620 210H500 M90 380H300L400 300H500 M900 355H710L610 300H500 M500 300V460" />
          <circle cx="100" cy="125" r="4" /><circle cx="900" cy="105" r="4" />
          <circle cx="90" cy="380" r="4" /><circle cx="900" cy="355" r="4" />
          <circle cx="500" cy="460" r="4" /><circle className="route-core" cx="500" cy="260" r="7" />
        </svg>

        <div className="hero-coordinate absolute left-4 top-4 sm:left-7 sm:top-6">50°27&apos;N / 30°31&apos;E</div>
        <div className="hero-coordinate absolute right-4 top-4 sm:right-7 sm:top-6">KYIV · UA</div>

        <p className="hero-wordmark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-semibold tracking-[-0.09em]">
          fomin<span className="text-red">.</span>
        </p>

        <nav aria-label="Explore the site" className="contents">
          {routes.map((route, index) => (
            <a
              key={route.href}
              href={route.href}
              className="route-node absolute"
              style={{ left: route.x, top: route.y }}
            >
              <span className="route-node-index">0{index + 1}</span>
              <span className="route-node-label">{route.label}</span>
              <span className="route-node-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>

        <span className="hero-coordinate absolute bottom-4 left-4 sm:bottom-6 sm:left-7">SELECT A COORDINATE TO EXPLORE</span>
        <span className="hero-coordinate absolute bottom-4 right-4 sm:bottom-6 sm:right-7">FIG. 01 — PORTFOLIO MAP</span>
      </figure>

      <div className="grid gap-8 border-b border-line py-8 sm:py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-end lg:gap-14">
        <div>
          <p className="eyebrow-rule mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t("eyebrow")}</p>
          <h1 id="hero-title" className="font-display balance max-w-4xl text-[clamp(2.5rem,6.2vw,5.3rem)] font-semibold leading-[0.96] tracking-tight">
            {lines.map((line, index) => <span key={`${line}-${index}`} className={`block ${index === lines.length - 1 ? "text-red" : ""}`}>{line}</span>)}
          </h1>
        </div>
        <div className="lg:pb-1">
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t("subtitle")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center bg-red px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-red-dim">{t("ctaPrimary")}</a>
            <a href="#services" className="inline-flex min-h-12 items-center justify-center border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-red hover:text-red">{t("ctaSecondary")}</a>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-3">
        {facts.map((fact, index) => (
          <div key={fact.label} className={`py-4 sm:py-6 ${index ? "border-l border-line pl-3 sm:pl-6" : ""} ${index < facts.length - 1 ? "pr-3 sm:pr-6" : ""}`}>
            <dt className="font-display text-2xl font-semibold leading-none sm:text-3xl lg:text-4xl">{fact.value}</dt>
            <dd className="mt-2 max-w-[15rem] text-[10px] leading-snug text-muted sm:text-xs">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
