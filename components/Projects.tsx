import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

const PROJECT_URL = "https://evnank.vercel.app/";

export function Projects() {
  const t = useTranslations("projects");
  const tags = t.raw("tags") as string[];

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
    >
      <Reveal className="mb-10 max-w-2xl sm:mb-12">
        <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {t("eyebrow")}
        </p>
        <h2
          id="portfolio-title"
          className="font-display balance text-3xl font-semibold leading-tight sm:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {t("intro")}
        </p>
      </Reveal>

      <Reveal className="grid border-y border-line lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col items-start py-6 sm:py-9 lg:pr-10 lg:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {t("label")}
          </p>
          <h3 className="font-display balance mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
            {t("projectTitle")}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {t("projectText")}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted" aria-label={t("detailsLabel")}>
            {tags.map((tag) => (
              <li key={tag} className="border-b border-line pb-1">
                {tag}
              </li>
            ))}
          </ul>

          <a
            href={PROJECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center justify-center bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-red"
          >
            {t("cta")}
          </a>
        </div>

        <figure className="border-t border-line py-4 sm:py-6 lg:border-l lg:border-t-0 lg:pl-6 lg:py-10">
          <a
            href={PROJECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("screenshots.home")}: ${t("cta")}`}
            className="group block overflow-hidden bg-[#102034]"
          >
            <div className="relative aspect-[7/6] w-full">
              <Image
                src="/portfolio/evnank-home.webp"
                alt={t("screenshots.home")}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>
          </a>
          <figcaption className="mt-3 text-xs text-muted">
            {t("screenshots.home")}
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
