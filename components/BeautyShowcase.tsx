import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { BrowserBar, ExternalButton, ShowcaseText } from "./ShowcaseText";

const BEAUTY_URL = "https://beauty-studio-fomin.vercel.app/";

export function BeautyShowcase() {
  const t = useTranslations("beautyShowcase");

  return (
    <Reveal as="article" className="card grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <figure className="order-2 border-t border-line p-4 sm:p-6 lg:order-1 lg:border-r lg:border-t-0">
        <div className="relative overflow-hidden rounded-[var(--r-inner)] border border-line">
          <BrowserBar>beauty-studio-fomin.vercel.app</BrowserBar>
          <a href={BEAUTY_URL} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] overflow-hidden" aria-label={`${t("imageAlt")}: ${t("cta")}`}>
            <Image src="/portfolio/beauty-studio-home.webp" alt={t("imageAlt")} fill sizes="(max-width: 1024px) 100vw, 760px" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
          </a>
          <a href={BEAUTY_URL} target="_blank" rel="noopener noreferrer" className="absolute bottom-3 right-3 z-10 block aspect-[4/3] w-[38%] overflow-hidden rounded-[calc(var(--r-inner)*.75)] border border-line-strong bg-paper shadow-2xl shadow-black/40 transition-transform duration-300 hover:-translate-y-1 sm:bottom-5 sm:right-5 sm:w-[32%]" aria-label={`${t("galleryAlt")}: ${t("cta")}`}>
            <Image src="/portfolio/beauty-studio-gallery.webp" alt={t("galleryAlt")} fill sizes="(max-width: 1024px) 40vw, 260px" className="object-cover object-top" />
          </a>
        </div>
        <figcaption className="mono mt-3 text-xs text-muted">{t("imageCaption")}</figcaption>
      </figure>
      <div className="order-1 flex lg:order-2">
        <ShowcaseText
          eyebrow={t("eyebrow").trim()}
          title={t("title")}
          description={t("description")}
          tags={t.raw("features") as string[]}
          tagsLabel={t("featuresLabel")}
          note={t("demoNote")}
          action={<ExternalButton href={BEAUTY_URL}>{t("cta")}</ExternalButton>}
        />
      </div>
    </Reveal>
  );
}
