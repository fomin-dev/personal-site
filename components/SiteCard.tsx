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
    <section aria-labelledby="site-card-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <Reveal className="grid items-center gap-8 border-y border-line py-7 sm:py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <div>
          <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t("eyebrow")}</p>
          <h2 id="site-card-title" className="font-display balance text-2xl font-semibold leading-tight sm:text-3xl">{t("title")}</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t("text")}</p>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-3 border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-red hover:text-red">{t("cta")} <span aria-hidden="true">↗</span></a>
        </div>
        <aside aria-label={t("eyebrow")} className="border border-line bg-paper/70">
          <div className="flex min-h-10 items-center justify-between border-b border-line px-4 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"><span>PROJECT / 000</span><span className="text-red">● ONLINE</span></div>
          <div className="p-5 sm:p-7">
            <p className="font-mono text-xs text-muted">{DISPLAY_URL}</p>
            <p className="font-display mt-5 text-3xl font-semibold leading-none sm:text-4xl">RU <span className="text-muted/40">/</span> UA <span className="text-muted/40">/</span> EN</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-5 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-wide text-muted sm:grid-cols-3">
              {STACK.map((item, index) => <li key={item} className="flex items-center gap-2 py-2"><span className="text-red">0{index + 1}</span>{item}</li>)}
            </ul>
          </div>
        </aside>
      </Reveal>
    </section>
  );
}
