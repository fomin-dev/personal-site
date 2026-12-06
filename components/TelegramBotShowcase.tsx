import { useTranslations } from "next-intl";
import { BotEmulator } from "./BotEmulator";
import { Reveal } from "./Reveal";
import { ExternalButton, ShowcaseText } from "./ShowcaseText";

const TELEGRAM_URL = "https://t.me/maison_belle_demo_bot";

export function TelegramBotShowcase() {
  const t = useTranslations("telegramBotShowcase");

  return (
    <Reveal as="article" className="card grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <ShowcaseText
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        tags={t.raw("features") as string[]}
        tagsLabel={t("featuresLabel")}
        note={t("demoNote")}
        action={<ExternalButton href={TELEGRAM_URL} primary>{t("cta")}</ExternalButton>}
      />
      <div className="flex flex-col justify-center border-t border-line bg-paper-2/40 p-4 sm:p-8 lg:border-l lg:border-t-0">
        <BotEmulator />
        <p className="mt-4 text-center text-xs text-muted">{t("emulatorCaption")}</p>
      </div>
    </Reveal>
  );
}
