import { useTranslations } from "next-intl";
import { BotEmulator } from "./BotEmulator";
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

      <div className="border-t border-line py-6 sm:py-8 lg:border-l lg:border-t-0 lg:pl-8 lg:py-10">
        <BotEmulator />
        <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-wide text-muted">{t("emulatorCaption")}</p>
      </div>
    </Reveal>
  );
}
