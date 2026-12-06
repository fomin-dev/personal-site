import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { HeroControls } from "./HeroControls";

type Fact = { value: string; label: string };

/** Section shortcuts drawn as a wiring diagram above the wordmark; x/y in the 1000×240 viewBox. */
const ROUTES = [
  { id: "services", x: 140, y: 72 },
  { id: "process", x: 380, y: 18 },
  { id: "portfolio", x: 300, y: 140 },
  { id: "faq", x: 610, y: 56 },
  { id: "why", x: 730, y: 140 },
] as const;

const STACK = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "aiogram", "FastAPI", "PostgreSQL", "SQLite", "BeautifulSoup", "Playwright", "Vercel", "Docker", "Telegram Bot API"];

export function Hero() {
  const t = useTranslations("hero");
  const nav = useTranslations("nav");
  const stack = useTranslations("stack");
  const facts = t.raw("facts") as Fact[];

  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-center">
          <nav className="hero-routes" aria-label={nav("sectionsLabel")}>
            <svg className="hero-route-wires" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
              <path d="M140 72v126c0 10 8 18 18 18h72" />
              <path d="M380 18h90c8 0 14 6 14 14v150" />
              <path d="M300 140v86" />
              <path d="M610 56h230c9 0 16 7 16 16v138" />
              <path d="M730 140v56c0 9-7 16-16 16h-74" />
              <circle cx="230" cy="216" r="3.5" />
              <circle cx="484" cy="182" r="3.5" />
              <circle cx="300" cy="226" r="3.5" />
              <circle cx="856" cy="210" r="3.5" />
              <circle cx="640" cy="212" r="3.5" />
            </svg>
            {ROUTES.map(({ id, x, y }) => (
              <a key={id} href={`#${id}`} className="hero-route-link" style={{ left: `${x / 10}%`, top: `${(y / 240) * 100}%` }}>{nav(id)}</a>
            ))}
          </nav>
          <p className="label hero-fade mb-6 md:hidden">{t("eyebrow")}</p>
          <p className="hero-wordmark" aria-hidden="true">
            <span className="hero-letter">f</span><span className="hero-letter">o</span><span className="hero-letter">m</span><span className="hero-letter">i</span><span className="hero-letter">n</span><span className="hero-wordmark-dot">.</span>
          </p>
          <div className="hero-fade flex flex-col items-center">
            <h1 id="hero-title" className="hero-title">
              <span className="sr-only">Fomin — </span>{t("title").replaceAll("\n", " ")}
            </h1>
            <p className="hero-description">{t("subtitle")}</p>
            <div className="hero-actions">
              <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {t("ctaPrimary")} <span aria-hidden="true" className="btn-arrow">↗</span>
              </a>
              <a href="#calculator" className="btn">{t("ctaSecondary")}</a>
            </div>
            <div className="hero-meta">
              <p className="hero-status"><i className="status-dot" aria-hidden="true" />{t("status")}</p>
              <HeroControls />
            </div>
            <dl className="hero-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.value}</dt>
                  <dd>{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="marquee" role="region" aria-label={stack("label")}>
        <ul className="marquee-track">
          {STACK.map((item) => <li key={item} className="marquee-item">{item}</li>)}
        </ul>
        <ul className="marquee-track" aria-hidden="true">
          {STACK.map((item) => <li key={item} className="marquee-item">{item}</li>)}
        </ul>
      </div>
    </section>
  );
}
