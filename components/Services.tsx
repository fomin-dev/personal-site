"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { CALC_SELECT_EVENT, SERVICE_ITEM_IDS } from "@/lib/calculator";

type ServiceItem = { name: string; price: string; description: string; extras: string[] };

/** Splits "от $25" into a qualifier and an amount so the amount can be set large. */
function splitPrice(price: string) {
  const match = price.match(/^(от|від|from)\s+(.+)$/i);
  return match ? { qualifier: match[1], amount: match[2] } : { qualifier: "", amount: price };
}

export function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (index: number) =>
    setOpen((current) => (current.includes(index) ? current.filter((item) => item !== index) : [...current, index]));

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} titleId="services-title" lead={t("note")} />
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item, index) => {
            const isOpen = open.includes(index);
            const extrasId = `service-extras-${index}`;
            const { qualifier, amount } = splitPrice(item.price);
            return (
              <Reveal as="li" key={item.name} delay={(index % 2) * 80} className="card card-pad service-card">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{item.name}</h3>
                  <p className="service-price">{qualifier ? <small>{qualifier}</small> : null}{amount}</p>
                </div>
                <p className="pretty mt-4 max-w-[52ch] flex-1 text-[0.9375rem] leading-relaxed text-muted sm:text-base">{item.description}</p>
                <div className="mt-6 border-t border-line pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-x-4">
                  <button type="button" onClick={() => toggle(index)} aria-expanded={isOpen} aria-controls={extrasId} className="service-toggle">
                    <span aria-hidden="true" className="plus" />
                    {isOpen ? t("collapseLabel") : t("expandLabel")}
                  </button>
                  {SERVICE_ITEM_IDS[index] ? (
                    <a
                      href="#calculator"
                      onClick={() => window.dispatchEvent(new CustomEvent(CALC_SELECT_EVENT, { detail: SERVICE_ITEM_IDS[index] }))}
                      className="mono inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-red"
                    >
                      {t("estimateLabel")} <span aria-hidden="true">→</span>
                    </a>
                  ) : null}
                  </div>
                  <div id={extrasId} className={`expand ${isOpen ? "is-open" : ""}`} inert={!isOpen}>
                    <div>
                      <ul className="tag-list pt-3 pb-1">
                        {item.extras.map((extra) => <li key={extra} className="tag normal-case tracking-normal">{extra}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
