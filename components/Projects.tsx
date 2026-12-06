import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { BrowserBar, ExternalButton, ShowcaseText } from "./ShowcaseText";
import { TelegramBotShowcase } from "./TelegramBotShowcase";
import { ScriptShowcase } from "./ScriptShowcase";
import { BeautyShowcase } from "./BeautyShowcase";

const PROJECT_URL = "https://evnank.vercel.app/";

export function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} titleId="portfolio-title" lead={t("intro")} />

        <div className="grid gap-5">
          <Reveal as="article" className="card grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <ShowcaseText
              eyebrow={t("label")}
              title={t("projectTitle")}
              description={t("projectText")}
              tags={t.raw("tags") as string[]}
              tagsLabel={t("detailsLabel")}
              action={<ExternalButton href={PROJECT_URL}>{t("cta")}</ExternalButton>}
            />
            <figure className="border-t border-line p-4 sm:p-6 lg:border-l lg:border-t-0">
              <div className="overflow-hidden rounded-[var(--r-inner)] border border-line">
                <BrowserBar>evnank.vercel.app</BrowserBar>
                <a href={PROJECT_URL} target="_blank" rel="noopener noreferrer" aria-label={`${t("screenshots.home")}: ${t("cta")}`} className="group block overflow-hidden bg-[#102034]">
                  <div className="relative aspect-[7/6] w-full">
                    <Image src="/portfolio/evnank-home.webp" alt={t("screenshots.home")} fill sizes="(max-width: 1024px) 100vw, 720px" className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
                  </div>
                </a>
              </div>
              <figcaption className="mono mt-3 text-xs text-muted">{t("screenshots.home")}</figcaption>
            </figure>
          </Reveal>

          <TelegramBotShowcase />
          <BeautyShowcase />
          <ScriptShowcase />
        </div>
      </div>
    </section>
  );
}
