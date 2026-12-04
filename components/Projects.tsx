import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { TelegramBotShowcase } from "./TelegramBotShowcase";

const PROJECT_URL = "https://evnank.vercel.app/";

export function Projects() {
  const t = useTranslations("projects");
  const tags = t.raw("tags") as string[];

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <Reveal className="mb-10 grid gap-5 sm:mb-12 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t("eyebrow")}</p>
          <h2 id="portfolio-title" className="font-display balance text-3xl font-semibold leading-tight sm:text-4xl">{t("title")}</h2>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base lg:justify-self-end">{t("intro")}</p>
      </Reveal>

      <Reveal className="grid border-y border-line lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <div className="flex flex-col items-start py-6 sm:py-9 lg:pr-10 lg:py-10">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-red">{t("label")}</p>
          <h3 className="font-display balance mt-4 text-2xl font-semibold leading-tight sm:text-3xl">{t("projectTitle")}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{t("projectText")}</p>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-wide text-muted" aria-label={t("detailsLabel")}>
            {tags.map((tag) => <li key={tag} className="border-b border-line pb-1.5">{tag}</li>)}
          </ul>
          <a href={PROJECT_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-red hover:text-red">
            {t("cta")} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <figure className="border-t border-line py-4 sm:py-6 lg:border-l lg:border-t-0 lg:pl-6 lg:py-10">
          <div className="overflow-hidden border border-line">
            <div className="flex min-h-10 items-center justify-between gap-3 border-b border-line bg-paper-2 px-3 sm:px-4">
              <span className="flex items-center gap-1.5" aria-hidden="true"><i className="h-1.5 w-1.5 rounded-full bg-red" /><i className="h-1.5 w-1.5 rounded-full bg-muted/50" /><i className="h-1.5 w-1.5 rounded-full bg-muted/30" /></span>
              <span className="truncate font-mono text-[9px] text-muted sm:text-[10px]">evnank.vercel.app</span>
              <span className="font-mono text-[9px] text-red">LIVE ↗</span>
            </div>
            <a href={PROJECT_URL} target="_blank" rel="noopener noreferrer" aria-label={`${t("screenshots.home")}: ${t("cta")}`} className="group block overflow-hidden bg-[#102034]">
              <div className="relative aspect-[7/6] w-full">
                <Image src="/portfolio/evnank-home.webp" alt={t("screenshots.home")} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
            </a>
          </div>
          <figcaption className="mt-3 flex justify-between gap-3 font-mono text-[9px] uppercase tracking-wide text-muted"><span>{t("screenshots.home")}</span><span>CASE 001</span></figcaption>
        </figure>
      </Reveal>
      <TelegramBotShowcase />
    </section>
  );
}
