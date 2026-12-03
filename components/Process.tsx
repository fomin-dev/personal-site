import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type Step = {
  title: string;
  text: string;
  meta: string;
};

export function Process() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as Step[];

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
    >
      <Reveal className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-12">
        <div>
          <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {t("eyebrow")}
          </p>
          <h2
            id="process-title"
            className="font-display balance text-3xl font-semibold leading-tight sm:text-4xl"
          >
            {t("title")}
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {t("text")}
        </p>
      </Reveal>

      <ol className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
        {steps.map((step, index) => (
          <Reveal
            as="li"
            key={step.title}
            className="flex flex-col border-t-2 border-line pt-4"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span aria-hidden="true" className="font-display text-2xl font-semibold text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wide text-muted">
                {step.meta}
              </span>
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold sm:text-2xl">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {step.text}
            </p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
