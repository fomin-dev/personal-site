import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { Payment } from "./Payment";

type Point = { title: string; text: string };

const ICONS = [
  // price agreed up front
  <path key="a" d="M4 7h16v10H4zM4 11h16M8 15h3" />,
  // always reachable
  <path key="b" d="M5 5h14v10H9l-4 4z" />,
  // tools for the task
  <path key="c" d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  // working result
  <path key="d" d="M5 12.5 10 17 19 7" />,
];

export function WhyMe() {
  const t = useTranslations("why");
  const points = t.raw("points") as Point[];
  return (
    <section id="why" aria-labelledby="why-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} titleId="why-title" lead={t("text")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => (
            <Reveal as="article" key={point.title} delay={index * 70} className="card card-pad">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-[var(--r-inner)] border border-line text-red">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[index % ICONS.length]}</svg>
              </span>
              <h3 className="font-display mt-8 text-xl font-semibold tracking-tight">{point.title}</h3>
              <p className="pretty mt-2 text-[0.9375rem] leading-relaxed text-muted">{point.text}</p>
            </Reveal>
          ))}
        </div>
        <Payment />
      </div>
    </section>
  );
}
