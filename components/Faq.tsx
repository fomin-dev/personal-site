import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { Reveal } from "./Reveal";

type FaqItem = { q: string; a: string };

export function Faq() {
  const t = useTranslations("faq");
  const tNav = useTranslations("nav");
  const items = t.raw("items") as FaqItem[];
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="label mb-5">{t("eyebrow")}</p>
          <h2 id="faq-title" className="section-title">{t("title")}</h2>
          <p className="section-lead mt-5">{t("text")}</p>
          <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="btn mt-8">
            {tNav("cta")} <span aria-hidden="true" className="btn-arrow">↗</span>
          </a>
        </Reveal>
        <Reveal className="border-t border-line">
          {items.map((item, index) => (
            <details key={item.q} className="faq-item border-b border-line" name="faq" open={index === 0}>
              <summary className="flex items-center justify-between gap-6 py-6">
                <h3 className="text-base font-semibold leading-snug transition-colors sm:text-lg">{item.q}</h3>
                <span aria-hidden="true" className="plus" />
              </summary>
              <p className="pretty max-w-[62ch] pb-6 pr-10 text-[0.9375rem] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
