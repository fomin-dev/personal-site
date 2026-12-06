import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

type Step = { title: string; text: string };

export function Process() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as Step[];
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} titleId="process-title" lead={t("text")} />
        <ol className="process-rail">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 90} className="process-step">
              <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{step.title}</h3>
              <p className="pretty mt-3 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
