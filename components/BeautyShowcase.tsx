import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

const BEAUTY_URL = "https://beauty-studio-fomin.vercel.app/";

export function BeautyShowcase() {
  const t = useTranslations("beautyShowcase");
  const features = t.raw("features") as string[];

  return (
    <section
      id="beauty-demo"
      aria-labelledby="beauty-title"
      className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 sm:pb-24"
    >
      <Reveal className="overflow-hidden border border-[#56362c] bg-[#211512] text-[#fbf1e5]">
        <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
          <div className="group relative min-h-[300px] overflow-hidden border-b border-[#56362c] bg-[#2d201b] sm:min-h-[420px] lg:min-h-[560px] lg:border-b-0 lg:border-r">
            <a
              href={BEAUTY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 block"
              aria-label={`${t("imageAlt")}: ${t("cta")}`}
            >
              <Image
                src="/portfolio/beauty-studio-home.webp"
                alt={t("imageAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </a>
            <span className="absolute inset-x-0 top-0 flex min-h-11 items-center border-b border-white/15 bg-[#211512]/90 px-4 py-3 font-mono text-[10px] text-[#f2d9c2] sm:px-5 sm:text-xs">
              beauty-studio-fomin.vercel.app
            </span>
            <span className="absolute bottom-4 left-4 max-w-[38%] bg-[#211512]/90 px-3 py-2 font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.12em] text-[#fbf1e5] sm:bottom-6 sm:left-6 sm:max-w-none sm:text-[10px]">
              {t("imageCaption")}
            </span>
            <a
              href={BEAUTY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 z-10 block aspect-[4/3] w-[40%] overflow-hidden border-2 border-[#fbf1e5] transition-transform duration-200 hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:w-[34%]"
              aria-label={`${t("galleryAlt")}: ${t("cta")}`}
            >
              <Image
                src="/portfolio/beauty-studio-gallery.webp"
                alt={t("galleryAlt")}
                fill
                sizes="(max-width: 1024px) 40vw, 20vw"
                className="object-cover object-top"
              />
              <span className="absolute inset-x-0 bottom-0 bg-[#211512]/90 px-2 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-wide text-[#fbf1e5] sm:px-3 sm:py-2 sm:text-[9px]">
                {t("galleryCaption")}
              </span>
            </a>
          </div>

          <div className="flex flex-col items-start justify-center p-6 sm:p-10 lg:p-12 xl:p-14">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e7a56f]">
              {t("eyebrow")}
            </p>
            <h2
              id="beauty-title"
              className="font-display balance mt-5 max-w-xl text-3xl font-semibold leading-[1.08] sm:text-4xl xl:text-5xl"
            >
              {t("title")}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#dac8b9] sm:text-base">
              {t("description")}
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#f2d9c2]" aria-label={t("featuresLabel")}>
              {features.map((feature) => (
                <li key={feature} className="border-b border-[#6b4a3e] pb-1.5">
                  {feature}
                </li>
              ))}
            </ul>

            <p className="mt-7 max-w-xl border-l-2 border-[#d97a3a] pl-4 text-xs leading-relaxed text-[#dac8b9] sm:text-sm">
              {t("demoNote")}
            </p>

            <a
              href={BEAUTY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#e47d35] px-5 py-3 text-sm font-semibold text-[#211512] transition-colors hover:bg-[#f19a58]"
            >
              {t("cta")}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
