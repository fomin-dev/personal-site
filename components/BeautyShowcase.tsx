import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

const BEAUTY_URL = "https://beauty-studio-fomin.vercel.app/";

export function BeautyShowcase() {
  const t = useTranslations("beautyShowcase");
  const features = t.raw("features") as string[];

  return (
    <section id="beauty-demo" aria-labelledby="beauty-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <Reveal className="grid border-y border-line lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="group relative min-h-[300px] overflow-hidden border-b border-line sm:min-h-[420px] lg:min-h-[560px] lg:border-b-0 lg:border-r">
          <a href={BEAUTY_URL} target="_blank" rel="noopener noreferrer" className="absolute inset-0 block" aria-label={`${t("imageAlt")}: ${t("cta")}`}>
            <Image src="/portfolio/beauty-studio-home.webp" alt={t("imageAlt")} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]" />
          </a>
          <span className="absolute inset-x-0 top-0 flex min-h-11 items-center justify-between gap-3 border-b border-line bg-paper/90 px-4 font-mono text-[9px] text-muted backdrop-blur sm:px-5 sm:text-[10px]">
            <span>beauty-studio-fomin.vercel.app</span><span className="text-red">LIVE ↗</span>
          </span>
          <span className="absolute bottom-4 left-4 max-w-[38%] border border-line bg-paper/90 px-3 py-2 font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.12em] text-ink backdrop-blur sm:bottom-6 sm:left-6 sm:max-w-none sm:text-[10px]">{t("imageCaption")}</span>
          <a href={BEAUTY_URL} target="_blank" rel="noopener noreferrer" className="absolute bottom-4 right-4 z-10 block aspect-[4/3] w-[40%] overflow-hidden border border-ink bg-paper transition-transform hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:w-[34%]" aria-label={`${t("galleryAlt")}: ${t("cta")}`}>
            <Image src="/portfolio/beauty-studio-gallery.webp" alt={t("galleryAlt")} fill sizes="(max-width: 1024px) 40vw, 20vw" className="object-cover object-top" />
            <span className="absolute inset-x-0 bottom-0 bg-paper/90 px-2 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-wide text-ink backdrop-blur sm:px-3 sm:py-2 sm:text-[9px]">{t("galleryCaption")}</span>
          </a>
        </div>

        <div className="flex flex-col items-start justify-center py-7 sm:py-10 lg:px-10 lg:py-12 xl:px-14">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-red">{t("eyebrow")}</p>
          <h2 id="beauty-title" className="font-display balance mt-5 max-w-xl text-3xl font-semibold leading-[1.08] sm:text-4xl xl:text-5xl">{t("title")}</h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t("description")}</p>
          <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-muted" aria-label={t("featuresLabel")}>
            {features.map((feature) => <li key={feature} className="border-b border-line pb-1.5">{feature}</li>)}
          </ul>
          <p className="mt-7 max-w-xl border-l border-red pl-4 text-xs leading-relaxed text-muted sm:text-sm">{t("demoNote")}</p>
          <a href={BEAUTY_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-red hover:text-red">{t("cta")} <span aria-hidden="true">↗</span></a>
        </div>
      </Reveal>
    </section>
  );
}
