import type { Metadata } from "next";
import {
  Fraunces,
  Noto_Sans_SC,
  Noto_Sans_TC,
  Noto_Serif_SC,
  Noto_Serif_TC,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { CoupleAccountProvider } from "@houyat/components/CoupleAccountProvider";
import { LanguageProvider } from "@houyat/components/LanguageProvider";
import { MobileNav } from "@houyat/components/MobileNav";
import { PlanProvider } from "@houyat/components/PlanProvider";
import { SiteFooter } from "@houyat/components/SiteFooter";
import { SiteHeader } from "@houyat/components/SiteHeader";
import "./houyat/globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

const zh = Noto_Sans_TC({
  weight: ["400", "500", "700"],
  variable: "--font-zh",
  preload: false,
});

const zhSerif = Noto_Serif_TC({
  weight: ["500", "700"],
  variable: "--font-serif-zh",
  preload: false,
});

const hans = Noto_Sans_SC({
  weight: ["400", "500", "700"],
  variable: "--font-hans",
  preload: false,
});

const hansSerif = Noto_Serif_SC({
  weight: ["500", "700"],
  variable: "--font-serif-hans",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://afterthebeepstudio.ca"),
  title: "Hou Yat · GTA Cantonese and Multicultural Wedding Guide",
  description:
    "Independent directory of GTA Cantonese and multicultural wedding vendors checked from public pages in December 2026, with free planning guides, an all-in Ontario budget calculator, and a no-login shareable shortlist.",
  alternates: { canonical: "/houyat" },
  icons: { icon: "/houyat-favicon.ico" },
  openGraph: {
    title: "Hou Yat",
    description:
      "GTA wedding and event guide with checked vendors, free planning guides, and an all-in Ontario budget calculator.",
    url: "https://afterthebeepstudio.ca/houyat",
    siteName: "Hou Yat",
    images: [{ url: "/houyat-og.jpg", width: 1200, height: 630, type: "image/jpeg" }],
    type: "website",
  },
};

const LANG_BOOT = `(function(){try{var h=localStorage.getItem("houyat.lang.v1");var s=localStorage.getItem("atb-lang");var l=h==="en"||h==="zh"||h==="zh-Hans"?h:(s==="zh"?"zh":"en");document.documentElement.lang=l==="zh"?"zh-Hant":l==="zh-Hans"?"zh-Hans":"en";document.documentElement.dataset.lang=l;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
        <meta property="og:title" content="Hou Yat" />
        <meta
          property="og:description"
          content="GTA wedding and event guide with checked vendors, free planning guides, and an all-in Ontario budget calculator."
        />
        <meta property="og:url" content="https://afterthebeepstudio.ca/houyat" />
        <meta property="og:image" content="https://afterthebeepstudio.ca/houyat-og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:description"
          content="GTA wedding and event guide with checked vendors, free planning guides, and an all-in Ontario budget calculator."
        />
      </head>
      <body
        className={`${sans.variable} ${serif.variable} ${zh.variable} ${zhSerif.variable} ${hans.variable} ${hansSerif.variable}`}
      >
        <LanguageProvider>
          <PlanProvider>
            <CoupleAccountProvider>
              <SiteHeader />
              {children}
              <SiteFooter />
              <MobileNav />
            </CoupleAccountProvider>
          </PlanProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
