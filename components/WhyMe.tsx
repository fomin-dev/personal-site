import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type Point = {
  title: string;
  text: string;
};

export function WhyMe() {
  const t = useTranslations("why");
  const points = t.raw("points") as Point[];

  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="bg-ink py-16 text-paper sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
          <div>
            <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-paper/75">
              {t("eyebrow")}
            </p>
            <h2
              id="why-title"
              className="font-display balance max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl"
            >
              {t("title")}
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-paper/75 sm:text-base">
            {t("text")}
          </p>
        </Reveal>

        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:gap-x-14">
          {points.map((point) => (
            <Reveal
              as="article"
              key={point.title}
              className="border-t border-paper/20 pt-4"
            >
              <h3 className="font-display text-xl font-semibold sm:text-2xl">
                {point.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75 sm:text-base">
                {point.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
