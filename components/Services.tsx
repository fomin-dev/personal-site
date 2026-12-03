"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type ServiceItem = {
  name: string;
  price: string;
  description: string;
  extras: string[];
};

export function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
    >
      <Reveal className="mb-10 max-w-2xl sm:mb-12">
        <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {t("eyebrow")}
        </p>
        <h2
          id="services-title"
          className="font-display balance text-3xl font-semibold leading-tight sm:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {t("note")}
        </p>
      </Reveal>

      <Reveal>
        <ol className="border-t border-line">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const extrasId = `service-extras-${index}`;

            return (
              <li
                key={item.name}
                className="grid gap-4 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-start sm:gap-8 sm:py-7"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 sm:block">
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      {item.name}
                    </h3>
                    <p className="font-mono text-sm font-semibold text-ink sm:mt-2">
                      {item.price}
                    </p>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                  <div
                    id={extrasId}
                    hidden={!isOpen}
                    className="mt-4 border-t border-line pt-4"
                  >
                    <ul className="grid gap-x-8 gap-y-2 text-sm text-muted sm:grid-cols-2">
                      {item.extras.map((extra) => (
                        <li key={extra} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 bg-red" />
                          <span>{extra}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={extrasId}
                  className="inline-flex min-h-11 w-fit items-center gap-3 text-left text-xs font-semibold uppercase tracking-wide text-ink transition-colors hover:text-red active:text-red-dim sm:justify-self-end"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center border border-line text-base font-normal transition-colors ${isOpen ? "border-red text-red" : ""}`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                  {isOpen ? t("collapseLabel") : t("expandLabel")}
                </button>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}
