"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { CALC_SERVICES, SUPPORT_PRICE, estimate, type ServiceId } from "@/lib/calculator";
import { Reveal } from "./Reveal";

export function Calculator() {
  const t = useTranslations("calculator");
  const [serviceId, setServiceId] = useState<ServiceId>("bot");
  const [selected, setSelected] = useState<string[]>([]);
  const [support, setSupport] = useState(false);

  const service = CALC_SERVICES.find((item) => item.id === serviceId) ?? CALC_SERVICES[0];
  const result = useMemo(() => estimate(service, selected), [service, selected]);

  const chooseService = (id: ServiceId) => {
    if (id === serviceId) return;
    setServiceId(id);
    setSelected([]);
  };

  const toggle = (id: string) =>
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  const optionLabels = service.options
    .filter((option) => selected.includes(option.id))
    .map((option) => t(`options.${service.id}.${option.id}`));

  const message = [
    t("message.intro", { service: t(`services.${service.id}`) }),
    optionLabels.length ? t("message.extras", { list: optionLabels.join(", ") }) : t("message.noExtras"),
    t("message.estimate", { price: result.price, from: result.minDays, to: result.maxDays }),
    support ? t("message.support") : "",
  ]
    .filter(Boolean)
    .join("\n");

  const href = `${CONTACTS.telegramUrl}?text=${encodeURIComponent(message)}`;

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <Reveal className="mb-10 max-w-2xl sm:mb-12">
        <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t("eyebrow")}</p>
        <h2 id="calculator-title" className="font-display balance text-3xl font-semibold leading-tight sm:text-4xl">{t("title")}</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{t("note")}</p>
      </Reveal>

      <Reveal className="grid border-y border-line lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="py-6 sm:py-9 lg:pr-10 lg:py-10">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">{t("stepType")}</p>
          <div role="radiogroup" aria-label={t("stepType")} className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-3">
            {CALC_SERVICES.map((item) => {
              const active = item.id === serviceId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => chooseService(item.id)}
                  className={`flex min-h-16 flex-col items-start justify-center gap-1 px-4 py-3 text-left transition-colors ${active ? "bg-red text-paper" : "bg-paper hover:text-red"}`}
                >
                  <span className="text-sm font-semibold">{t(`services.${item.id}`)}</span>
                  <span className={`font-mono text-[11px] ${active ? "text-paper/80" : "text-muted"}`}>{t("fromPrice", { price: item.base })}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-9 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">{t("stepExtras")}</p>
          <ul className="mt-4 border-t border-line">
            {service.options.map((option) => {
              const checked = selected.includes(option.id);
              const id = `calc-${service.id}-${option.id}`;
              return (
                <li key={option.id} className="border-b border-line">
                  <label htmlFor={id} className="flex min-h-14 cursor-pointer items-center gap-4 py-3">
                    <input id={id} type="checkbox" checked={checked} onChange={() => toggle(option.id)} className="h-4 w-4 shrink-0 accent-red" />
                    <span className="flex-1 text-sm sm:text-base">{t(`options.${service.id}.${option.id}`)}</span>
                    <span className="font-mono text-xs text-muted">+${option.price}</span>
                  </label>
                </li>
              );
            })}
            <li className="border-b border-line">
              <label htmlFor="calc-support" className="flex min-h-14 cursor-pointer items-center gap-4 py-3">
                <input id="calc-support" type="checkbox" checked={support} onChange={() => setSupport((value) => !value)} className="h-4 w-4 shrink-0 accent-red" />
                <span className="flex-1 text-sm sm:text-base">{t("support")}</span>
                <span className="font-mono text-xs text-muted">${SUPPORT_PRICE}{t("perMonth")}</span>
              </label>
            </li>
          </ul>
        </div>

        <aside aria-labelledby="calculator-result" className="flex flex-col border-t border-line bg-paper-2/60 py-6 sm:py-9 lg:border-l lg:border-t-0 lg:px-10 lg:py-10">
          <p id="calculator-result" className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-red">{t("result")}</p>
          <div aria-live="polite" className="mt-6">
            <p className="font-mono text-5xl font-semibold tracking-tight sm:text-6xl">
              <span className="mr-2 align-middle text-sm font-medium text-muted">{t("from")}</span>${result.price}
            </p>
            <p className="mt-3 font-mono text-sm text-muted">
              {t("days", { from: result.minDays, to: result.maxDays })}
              {support ? <span> · +${SUPPORT_PRICE}{t("perMonth")}</span> : null}
            </p>
          </div>
          <p className="mt-8 border-l border-red pl-4 text-xs leading-relaxed text-muted sm:text-sm">{t("disclaimer")}</p>
          <a href={href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 w-fit items-center gap-3 border border-red px-5 py-3 text-sm font-semibold transition-colors hover:bg-red hover:text-paper">
            {t("cta")} <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </Reveal>
    </section>
  );
}
