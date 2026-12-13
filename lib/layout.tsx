import type { Metadata } from "next";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@/app/globals.css";
import { site, type Content } from "@/lib/site";

export function makeMetadata(t: Content): Metadata {
  return {
    title: `${t.lang === "fa" ? t.brand : site.name} | ${t.tagline}`,
    description: t.metaDescription,
    icons: { icon: "/icon.svg" },
    alternates: { languages: { en: "/", fa: "/fa" } },
    // The picture shown when the site link is shared (Telegram, LinkedIn, WhatsApp…)
    metadataBase: new URL(site.url),
    openGraph: {
      title: `${t.lang === "fa" ? t.brand : site.name}`,
      description: t.metaDescription,
      url: t.lang === "fa" ? "/fa" : "/",
      locale: t.lang === "fa" ? "fa_IR" : "en_CA",
      type: "website",
      images: [{ url: "/images/clinic-ai-share.jpg", width: 1248, height: 832, alt: t.heroImageAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function Shell({ t, children }: { t: Content; children: React.ReactNode }) {
  return (
    <html lang={t.lang} dir={t.dir}>
      <body>{children}</body>
    </html>
  );
}
