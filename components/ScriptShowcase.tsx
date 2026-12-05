import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { Reveal } from "./Reveal";

const SAMPLE_CODE = `import csv
import requests
from bs4 import BeautifulSoup

URL = "https://example.com/catalog"


def parse_prices(html: str) -> list[dict]:
    soup = BeautifulSoup(html, "html.parser")
    rows = []
    for card in soup.select(".product"):
        rows.append({
            "name": card.select_one(".title").get_text(strip=True),
            "price": card.select_one(".price").get_text(strip=True),
        })
    return rows


def main() -> None:
    response = requests.get(URL, timeout=15)
    response.raise_for_status()
    rows = parse_prices(response.text)

    with open("prices.csv", "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=["name", "price"])
        writer.writeheader()
        writer.writerows(rows)

    print(f"Saved rows: {len(rows)}")


if __name__ == "__main__":
    main()
`;

export function ScriptShowcase() {
  const t = useTranslations("scriptShowcase");
  const features = t.raw("features") as string[];
  const columns = t.raw("columns") as string[];
  const rows = t.raw("rows") as string[][];

  return (
    <Reveal as="article" className="mt-12 grid border-y border-line lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
      <div className="flex flex-col items-start py-6 sm:py-9 lg:pr-10 lg:py-10">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-red">{t("eyebrow")}</p>
        <h3 className="font-display balance mt-4 text-2xl font-semibold leading-tight sm:text-3xl">{t("title")}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{t("description")}</p>
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-wide text-muted" aria-label={t("featuresLabel")}>
          {features.map((feature) => <li key={feature} className="border-b border-line pb-1.5">{feature}</li>)}
        </ul>
        <p className="mt-7 max-w-xl border-l border-red pl-4 text-xs leading-relaxed text-muted sm:text-sm">{t("note")}</p>
        <a href={CONTACTS.telegramUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 border border-red px-5 py-3 text-sm font-semibold transition-colors hover:bg-red hover:text-paper">
          {t("cta")} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="grid min-w-0 gap-4 border-t border-line py-6 sm:py-8 lg:border-l lg:border-t-0 lg:pl-8 lg:py-10">
        <figure className="min-w-0 overflow-hidden border border-line bg-paper-2">
          <figcaption className="flex min-h-10 items-center justify-between gap-3 border-b border-line px-3 font-mono text-[10px] text-muted sm:px-4">
            <span>{t("fileCode")}</span>
            <span className="text-red">{t("codeLabel")}</span>
          </figcaption>
          <pre tabIndex={0} aria-label={t("codeAria")} className="max-h-[22rem] overflow-auto p-4 font-mono text-[11px] leading-relaxed sm:text-xs"><code>{SAMPLE_CODE}</code></pre>
        </figure>

        <figure className="min-w-0 overflow-hidden border border-line bg-paper-2">
          <figcaption className="flex min-h-10 items-center justify-between gap-3 border-b border-line px-3 font-mono text-[10px] text-muted sm:px-4">
            <span>{t("fileResult")}</span>
            <span className="text-red">{t("resultLabel")}</span>
          </figcaption>
          <div tabIndex={0} aria-label={t("resultAria")} className="overflow-x-auto">
            <table className="w-full min-w-[18rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wide text-muted">
                  {columns.map((column) => <th key={column} scope="col" className="px-4 py-2 font-medium">{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-b-0">
                    {row.map((cell, index) => <td key={cell} className={`px-4 py-2.5 ${index === row.length - 1 ? "font-mono" : ""}`}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      </div>
    </Reveal>
  );
}
