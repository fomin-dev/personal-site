import { useTranslations } from "next-intl";
import { HeroControls } from "./HeroControls";

type Fact = { value: string; label: string };

const ROUTES = [
  { id: "services", key: "services" },
  { id: "portfolio", key: "portfolio" },
  { id: "process", key: "process" },
  { id: "why", key: "why" },
  { id: "faq", key: "faq" },
] as const;

export function Hero() {
  const t = useTranslations("hero");
  const nav = useTranslations("nav");
  const facts = t.raw("facts") as Fact[];
  const serviceLine = t("title").replaceAll("\n", " ");
  const routeLabel = (key: (typeof ROUTES)[number]["key"]) =>
    key === "portfolio" ? nav("portfolio") : nav(key);

  return (
    <section id="top" aria-labelledby="hero-title" className="hero-section">
      <div className="hero-stage">
        <svg className="hero-route-wires" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M220 192v147c0 15 12 26 27 26h111" />
          <path d="M450 137H320c-12 0-20 9-20 21v110" />
          <path d="M425 237h132c16 0 25 10 25 25v58" />
          <path d="M628 192h163c15 0 24 10 24 25v147" />
          <path d="M700 237v73" />
          <circle cx="358" cy="365" r="3.5" />
          <circle cx="300" cy="268" r="3.5" />
          <circle cx="582" cy="320" r="3.5" />
          <circle cx="815" cy="364" r="3.5" />
          <circle cx="700" cy="310" r="3.5" />
        </svg>

        <nav className="hero-route-map" aria-label={nav("sectionsLabel")}>
          {ROUTES.map(({ id, key }) => (
            <a key={id} href={`#${id}`} className={`hero-route-link hero-route--${id}`}>
              {routeLabel(key)}
            </a>
          ))}
        </nav>

        <div className="hero-center">
          <h1 id="hero-title" className="hero-wordmark-text" aria-label="Fomin">
            <span className="hero-letter">f</span><span className="hero-letter">o</span><span className="hero-letter">m</span><span className="hero-letter">i</span><span className="hero-letter">n</span><span className="hero-wordmark-dot" aria-hidden="true">.</span>
          </h1>
          <p className="hero-eyebrow">{t("eyebrow")}</p>
          <p className="hero-service-line">{serviceLine}</p>
          <p className="hero-description">{t("subtitle")}</p>
          <p className="hero-status"><i className="status-dot" aria-hidden="true" />{t("status")}</p>
          <HeroControls />
          <dl className="hero-facts" aria-label={t("eyebrow")}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="hero-side-note" aria-hidden="true">
          <strong>F.</strong><span>{t("eyebrow")}</span>
        </aside>
      </div>
    </section>
  );
}
