import type { Metadata, Viewport } from "next";
import { Alegreya, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { StructuredData } from "@/components/StructuredData";
import { OG_LOCALES, SITE_URL, languageAlternates } from "@/lib/site";
import "../globals.css";

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

// Only used when a visitor switches the type control to serif.
const alegreya = Alegreya({
  variable: "--font-alegreya",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["600", "700", "800"],
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/**
 * Applies the visitor's saved appearance before first paint, so a light-theme
 * visitor never sees a dark flash. Mirrors the keys HeroControls writes.
 */
const APPEARANCE_SCRIPT = `(function(){try{var d=document.documentElement,s=localStorage,k={theme:["dark","light"],type:["sans","serif"],spacing:["roomy","compact"],radius:["round","square"],grid:["quiet","strong"]};for(var n in k){var v=s.getItem("fomin-"+n);if(k[n].indexOf(v)>-1)d.dataset[n]=v;}if(d.dataset.theme==="light"){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="#f4f2ed";}}catch(e){}})();`;

const CLIENT_NAMESPACES = ["nav", "contacts", "hero", "services", "calculator", "botEmulator", "mobileCta"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "dark light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: t.raw("keywords") as string[],
    applicationName: "Fomin",
    authors: [{ name: "Fomin" }],
    creator: "Fomin",
    publisher: "Fomin",
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: languageAlternates(),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      siteName: "Fomin",
      locale: OG_LOCALES[locale] ?? locale,
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALES[other] ?? other),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });
  // Client components only need these namespaces; the rest renders on the server.
  const all = await getMessages();
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((key) => [key, all[key]]));

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${interTight.variable} ${alegreya.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">{t("skip")}</a>
        <NextIntlClientProvider messages={clientMessages}>
          {children}
        </NextIntlClientProvider>
        <StructuredData locale={locale} />
      </body>
    </html>
  );
}
