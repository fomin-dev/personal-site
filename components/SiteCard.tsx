import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { SITE_URL } from "@/lib/site";
import { Reveal } from "./Reveal";

const DISPLAY_URL = SITE_URL.replace(/^https?:\/\//, "");
const STACK = ["Next.js", "next-intl", "SEO", "Vercel", "Responsive"];

/** The current site is itself a portfolio example. */
export function SiteCard() {
  const t = useTranslations("siteCard");

  return (
    <section
      aria-labelledby="site-card-title"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
    >
      <Reveal className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <div>
          <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {t("eyebrow")}
          </p>
          <h2
            id="site-card-title"
            className="font-display balance text-2xl font-semibold leading-tight sm:text-3xl"
          >
            {t("title")}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {t("text")}
          </p>
          <a
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center justify-center bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-red"
          >
            {t("cta")}
          </a>
        </div>

        <aside
          aria-label={t("eyebrow")}
          className="bg-ink p-6 text-paper sm:p-9"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper/70">
            {DISPLAY_URL}
          </p>
          <p className="font-display mt-5 text-3xl font-semibold leading-none sm:text-4xl">
            RU <span className="text-paper/35">/</span> UA <span className="text-paper/35">/</span>{" "}
            EN
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-x-5 border-t border-paper/20 pt-4 font-mono text-xs text-paper/75 sm:grid-cols-3">
            {STACK.map((item) => (
              <li key={item} className="py-2">
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </Reveal>
    </section>
  );
}
