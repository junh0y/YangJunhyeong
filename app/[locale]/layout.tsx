import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { getContent, isLocale, locales } from "@/data";
import { siteUrl } from "@/data/site";
import "../globals.css";

import Sidebar from "@/components/Sidebar";

const suit = localFont({
  src: "../../fonts/SUIT-Variable.woff2",
  weight: "100 900",
  variable: "--font-suit",
  display: "swap",
});

type Params = Promise<{ locale: string }>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta, profile } = getContent(locale);

  const languages = Object.fromEntries(
    locales.map((l) => [l, `/${l}`])
  ) as Record<string, string>;
  const ogLocale = { ko: "ko_KR", en: "en_US" } as const;

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...languages, "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      siteName: profile.name,
      title: meta.title,
      description: meta.description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getContent(locale);

  return (
    <html lang={locale} className={suit.variable}>
      <body>
        <div className="inner">
          <Sidebar content={content} />
          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}