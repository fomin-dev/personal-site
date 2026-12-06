import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type Method = { label: string };

/** Payment terms, shown as a wide band under the working conditions. */
export function Payment() {
  const t = useTranslations("payment");
  const methods = t.raw("methods") as Method[];
  return (
    <Reveal className="card card-pad mt-4 grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-12">
      <p className="mono text-6xl font-semibold tracking-[-0.06em] text-red sm:text-7xl">50%</p>
      <div>
        <p className="label no-mark">{t("eyebrow")}</p>
        <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight">{t("title")}</h3>
        <p className="pretty mt-2 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">{t("text")}</p>
      </div>
      <ul className="tag-list">
        {methods.map((method) => <li key={method.label} className="tag min-h-10 px-4 text-xs text-ink">{method.label}</li>)}
      </ul>
    </Reveal>
  );
}
