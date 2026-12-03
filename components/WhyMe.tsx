import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type Point = { title: string; text: string };

export function WhyMe() {
  const t = useTranslations("why");
  const points = t.raw("points") as Point[];
  return (
    <section id="why" aria-labelledby="why-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="border-y border-line py-7 sm:py-10">
        <Reveal className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
          <div>
            <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t("eyebrow")}</p>
            <h2 id="why-title" className="font-display balance max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{t("title")}</h2>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{t("text")}</p>
        </Reveal>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:gap-x-14">
          {points.map((point, index) => (
            <Reveal as="article" key={point.title} className="relative border-t border-line pt-4">
              <span className="mb-4 block font-mono text-[10px] tracking-[0.15em] text-red">POINT — 0{index + 1}</span>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">{point.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{point.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
