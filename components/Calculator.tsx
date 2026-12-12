"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { CALC_SELECT_EVENT, CALC_SERVICES, SUPPORT_PRICE, estimate, type ServiceId } from "@/lib/calculator";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** Eases a displayed number towards its target; jumps straight there with reduced motion. */
function useAnimatedNumber(target: number) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const duration = 420;
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      current.current = Math.round(from + (target - from) * eased);
      setValue(current.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

export function Calculator() {
  const t = useTranslations("calculator");
  const [serviceId, setServiceId] = useState<ServiceId>("bot");
  const [selected, setSelected] = useState<string[]>([]);
  const [support, setSupport] = useState(false);

  const service = CALC_SERVICES.find((item) => item.id === serviceId) ?? CALC_SERVICES[0];
  const result = useMemo(() => estimate(service, selected), [service, selected]);
  const shownPrice = useAnimatedNumber(result.price);

  const chooseService = (id: ServiceId) => {
    if (id === serviceId) return;
    setServiceId(id);
    setSelected([]);
  };

  // Service cards elsewhere on the page can preselect a service.
  const chooseRef = useRef(chooseService);
  useEffect(() => { chooseRef.current = chooseService; });
  useEffect(() => {
    const onSelect = (event: Event) => {
      const id = (event as CustomEvent<ServiceId>).detail;
      if (!CALC_SERVICES.some((item) => item.id === id)) return;
      chooseRef.current(id);
    };
    window.addEventListener(CALC_SELECT_EVENT, onSelect);
    return () => window.removeEventListener(CALC_SELECT_EVENT, onSelect);
  }, []);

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

  // Arrow keys move between the three radio buttons, as in a native radio group.
  const onRadioKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = CALC_SERVICES.findIndex((item) => item.id === serviceId);
    const next = CALC_SERVICES[(index + step + CALC_SERVICES.length) % CALC_SERVICES.length];
    chooseService(next.id);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)?.focus();
  };

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="section">
      <div className="container-x">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} titleId="calculator-title" lead={t("note")} />

        <Reveal className="card grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="card-pad">
            <p className="label no-mark">{t("stepType")}</p>
            <div role="radiogroup" aria-label={t("stepType")} onKeyDown={onRadioKey} className="segmented mt-4">
              {CALC_SERVICES.map((item) => {
                const active = item.id === serviceId;
                return (
                  <button
                    key={item.id}
                    data-id={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => chooseService(item.id)}
                    className="segment"
                  >
                    <span className="text-[0.9375rem] font-semibold">{t(`services.${item.id}`)}</span>
                    <span className={`mono text-xs ${active ? "text-red" : "text-muted"}`}>{t("fromPrice", { price: item.base })}</span>
                  </button>
                );
              })}
            </div>

            <p className="label no-mark mt-10">{t("stepExtras")}</p>
            <ul className="mt-2">
              {service.options.map((option) => {
                const id = `calc-${service.id}-${option.id}`;
                return (
                  <li key={option.id}>
                    <label htmlFor={id} className="check-row">
                      <input id={id} type="checkbox" checked={selected.includes(option.id)} onChange={() => toggle(option.id)} />
                      <span className="flex-1 text-[0.9375rem] sm:text-base">{t(`options.${service.id}.${option.id}`)}</span>
                      <span className="mono text-sm text-muted">+${option.price}</span>
                    </label>
                  </li>
                );
              })}
              <li>
                <label htmlFor="calc-support" className="check-row">
                  <input id="calc-support" type="checkbox" checked={support} onChange={() => setSupport((value) => !value)} />
                  <span className="flex-1 text-[0.9375rem] sm:text-base">{t("support")}</span>
                  <span className="mono text-sm text-muted">${SUPPORT_PRICE}{t("perMonth")}</span>
                </label>
              </li>
            </ul>
          </div>

          <aside aria-labelledby="calculator-result" className="card-pad flex flex-col border-t border-line bg-paper-2/60 lg:border-l lg:border-t-0">
            <p id="calculator-result" className="label is-accent">{t("result")}</p>
            <p className="sr-only" aria-live="polite">{t("from")} ${result.price}, {t("days", { from: result.minDays, to: result.maxDays })}</p>
            <div aria-hidden="true" className="mt-8">
              <p className="mono flex items-baseline gap-3 text-6xl font-semibold tracking-[-0.05em] sm:text-7xl">
                <span className="text-base font-medium tracking-normal text-muted">{t("from")}</span><span className="tabular-nums">${shownPrice}</span>
              </p>
              <p className="mono mt-4 text-sm text-muted">
                {t("days", { from: result.minDays, to: result.maxDays })}
                {support ? <span> · +${SUPPORT_PRICE}{t("perMonth")}</span> : null}
              </p>
            </div>
            <p className="note mt-8 lg:mt-auto">{t("disclaimer")}</p>
            <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full sm:w-fit">
              {t("cta")} <span aria-hidden="true" className="btn-arrow">↗</span>
            </a>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
