import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type Method = { label: string };

export function Payment() {
  const t = useTranslations("payment");
  const methods = t.raw("methods") as Method[];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="grid gap-8 border-y border-line py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14">
        <div className="max-w-2xl">
          <p className="eyebrow-rule mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t("eyebrow")}</p>
          <h2 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{t("title")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{t("text")}</p>
        </div>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {methods.map((method, index) => <li key={method.label} className="flex items-center gap-3 border-b border-line py-3 text-sm font-semibold"><span className="font-mono text-[9px] text-red">0{index + 1}</span>{method.label}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
