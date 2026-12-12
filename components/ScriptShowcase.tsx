import { useTranslations } from "next-intl";
import { CONTACTS } from "@/lib/contacts";
import { Reveal } from "./Reveal";
import { BrowserBar, ExternalButton, ShowcaseText } from "./ShowcaseText";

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

/** Tiny highlighter for the sample: keywords, strings and comments only. */
const TOKEN = /("(?:[^"\\]|\\.)*"|f"(?:[^"\\]|\\.)*"|#.*$)|\b(import|from|def|return|for|in|with|as|if|None|print)\b/gm;

function highlight(code: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(code.slice(last, index));
    parts.push(<span key={index} className={match[1] ? "text-[var(--code-string)]" : "text-red"}>{match[0]}</span>);
    last = index + match[0].length;
  }
  parts.push(code.slice(last));
  return parts;
}

export function ScriptShowcase() {
  const t = useTranslations("scriptShowcase");
  const columns = t.raw("columns") as string[];
  const rows = t.raw("rows") as string[][];

  return (
    <Reveal as="article" className="card grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <ShowcaseText
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        tags={t.raw("features") as string[]}
        tagsLabel={t("featuresLabel")}
        note={t("note")}
        action={<ExternalButton href={CONTACTS.telegramUrl} primary>{t("cta")}</ExternalButton>}
      />

      <div className="grid min-w-0 content-center gap-4 border-t border-line bg-paper-2/40 p-4 sm:p-6 lg:border-l lg:border-t-0">
        <figure className="min-w-0 overflow-hidden rounded-[var(--r-inner)] border border-line bg-paper">
          <figcaption><BrowserBar aside={<span className="text-red">{t("codeLabel")}</span>}>{t("fileCode")}</BrowserBar></figcaption>
          <pre tabIndex={0} aria-label={t("codeAria")} className="mono max-h-[22rem] overflow-auto p-4 text-xs leading-relaxed sm:text-[0.8125rem]"><code>{highlight(SAMPLE_CODE)}</code></pre>
        </figure>

        <figure className="min-w-0 overflow-hidden rounded-[var(--r-inner)] border border-line bg-paper">
          <figcaption><BrowserBar aside={<span className="text-red">{t("resultLabel")}</span>}>{t("fileResult")}</BrowserBar></figcaption>
          <div tabIndex={0} aria-label={t("resultAria")} className="overflow-x-auto">
            <table className="w-full min-w-[18rem] text-left text-sm">
              <thead>
                <tr className="mono border-b border-line text-xs uppercase tracking-wide text-muted">
                  {columns.map((column) => <th key={column} scope="col" className="px-4 py-2.5 font-medium">{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-b-0">
                    {row.map((cell, index) => <td key={cell} className={`px-4 py-2.5 ${index === row.length - 1 ? "mono" : ""}`}>{cell}</td>)}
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
