import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { CONTACTS } from "@/lib/contacts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Fomin";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const INK = "#f2f1ed";
const PAPER = "#0d0d0d";
const RED = "#ff5a3c";
const MUTED = "#9b988f";
const LINE = "#262626";
const GRID = "#191919";

type Fact = { value: string; label: string };

/** Social preview in the site's own style, one per locale. */
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const facts = (t.raw("facts") as Fact[]).slice(0, 2);
  const fonts = join(process.cwd(), "assets/fonts");
  const [medium, bold, mono] = await Promise.all([
    readFile(join(fonts, "InterTight-500.ttf")),
    readFile(join(fonts, "InterTight-700.ttf")),
    readFile(join(fonts, "JetBrainsMono-500.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: PAPER,
          backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          color: INK,
          fontFamily: "Inter Tight",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "JetBrains Mono", fontSize: 22, color: MUTED, letterSpacing: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 10, height: 10, background: RED }} />
            {t("eyebrow").toUpperCase()}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#3ddc84" }} />
            {t("status")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 230, fontWeight: 700, letterSpacing: -16, lineHeight: 0.9 }}>
            fomin<span style={{ color: RED }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 46, fontWeight: 500, letterSpacing: -1, lineHeight: 1.15, maxWidth: 900 }}>
            {t("title").replaceAll("\n", " ")}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${LINE}`, paddingTop: 28 }}>
          <div style={{ display: "flex", gap: 48 }}>
            {facts.map((fact) => (
              <div key={fact.label} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: 34, color: INK }}>{fact.value}</span>
                <span style={{ fontSize: 24, color: MUTED }}>{fact.label}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", padding: "12px 24px", borderRadius: 999, background: RED, color: PAPER, fontFamily: "JetBrains Mono", fontSize: 24 }}>
            {CONTACTS.telegramHandle}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter Tight", data: medium, weight: 500, style: "normal" },
        { name: "Inter Tight", data: bold, weight: 700, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
