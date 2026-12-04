import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

const TELEGRAM_URL = "https://t.me/maison_belle_demo_bot";

export function TelegramBotShowcase() {
  const t = useTranslations("telegramBotShowcase");
  const features = t.raw("features") as string[];

  return (
    <Reveal as="article" className="mt-12 grid border-y border-line lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
      <div className="flex flex-col items-start py-6 sm:py-9 lg:pr-10 lg:py-10">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-red">{t("eyebrow")}</p>
        <h3 className="font-display balance mt-4 text-2xl font-semibold leading-tight sm:text-3xl">{t("title")}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{t("description")}</p>
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-wide text-muted" aria-label={t("featuresLabel")}>
          {features.map((feature) => <li key={feature} className="border-b border-line pb-1.5">{feature}</li>)}
        </ul>
        <p className="mt-7 max-w-xl border-l border-red pl-4 text-xs leading-relaxed text-muted sm:text-sm">{t("demoNote")}</p>
        <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 border border-red px-5 py-3 text-sm font-semibold transition-colors hover:bg-red hover:text-paper">
          {t("cta")} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <figure className="border-t border-line py-4 sm:py-6 lg:border-l lg:border-t-0 lg:pl-6 lg:py-10">
        <div className="overflow-hidden border border-line bg-paper-2">
          <div className="flex min-h-10 items-center justify-between gap-3 border-b border-line px-3 sm:px-4">
            <span className="flex items-center gap-1.5" aria-hidden="true"><i className="h-1.5 w-1.5 rounded-full bg-red" /><i className="h-1.5 w-1.5 rounded-full bg-muted/50" /><i className="h-1.5 w-1.5 rounded-full bg-muted/30" /></span>
            <span className="truncate font-mono text-[9px] text-muted sm:text-[10px]">{t("url")}</span>
            <span className="font-mono text-[9px] text-red">{t("status")}</span>
          </div>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="group flex justify-center overflow-hidden bg-[#dce8d1]" aria-label={`${t("imageAlt")}: ${t("cta")}`}>
            <Image src="/portfolio/maison-belle-bot.webp" alt={t("imageAlt")} width={430} height={618} sizes="(max-width: 1024px) 100vw, 430px" className="h-auto w-full max-w-[430px] transition-transform duration-500 group-hover:scale-[1.01]" />
          </a>
        </div>
        <figcaption className="mt-3 flex justify-between gap-3 font-mono text-[9px] uppercase tracking-wide text-muted"><span>{t("imageCaption")}</span><span>CASE / BOT-01</span></figcaption>
      </figure>
    </Reveal>
  );
}
