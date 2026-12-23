import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getCopy } from "@/lib/copy";
import { isLang, LANG_STORAGE_KEY, type Lang } from "@/lib/language";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-500-italic.css";
import "@fontsource/fraunces/latin-600-italic.css";
import "@fontsource/noto-sans-tc/latin-400.css";
import "@fontsource/noto-sans-tc/latin-500.css";
import "@fontsource/noto-sans-tc/latin-700.css";
import "@fontsource/noto-sans-tc/chinese-traditional-400.css";
import "@fontsource/noto-sans-tc/chinese-traditional-500.css";
import "@fontsource/noto-sans-tc/chinese-traditional-700.css";
import "./globals.css";

async function readLang(): Promise<Lang> {
  const jar = await cookies();
  const stored = jar.get(LANG_STORAGE_KEY)?.value ?? null;
  return isLang(stored) ? stored : "en";
}

export async function generateMetadata(): Promise<Metadata> {
  const copy = getCopy(await readLang());
  return {
    metadataBase: new URL("https://afterthebeepstudio.ca"),
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: "/" },
    icons: { icon: "/favicon.png" },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: "https://afterthebeepstudio.ca/",
      siteName: "After the Beep Studio",
      images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg" }],
      type: "website",
    },
    keywords: [
      "video guestbook Toronto",
      "audio guestbook Toronto",
      "vintage phone guestbook GTA",
      "retro phone guestbook Markham",
      "wedding video guestbook Ontario",
      "Cantonese wedding guestbook Toronto",
      "brand activation photo booth alternative Toronto",
      "experiential marketing video booth Toronto",
      "pop-up event video guestbook station GTA",
      "corporate event video guestbook Toronto",
    ],
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "After the Beep Studio",
  description:
    "One bespoke white retro video phone for brand activations, weddings, and celebrations across Toronto and the GTA. Only one event booked per date.",
  url: "https://afterthebeepstudio.ca/",
  sameAs: ["https://www.instagram.com/afterthebeepstudio.ca"],
  areaServed: [
    "Toronto",
    "Markham",
    "Richmond Hill",
    "Vaughan",
    "North York",
    "Scarborough",
    "Mississauga",
    "Oakville",
    "Greater Toronto Area",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  priceRange: "$$",
  serviceType: [
    "Video Guestbook Rental",
    "Vintage Phone Guestbook",
    "Brand Activation Experiential Booth",
    "Wedding Entertainment",
  ],
};

const LANG_BOOT = `(function(){try{var k=${JSON.stringify(LANG_STORAGE_KEY)};var l=localStorage.getItem(k);if(l!=="en"&&l!=="zh")l="en";document.documentElement.lang=l==="zh"?"zh-Hant":"en";document.documentElement.dataset.lang=l;document.cookie=k+"="+l+";path=/;max-age=31536000;samesite=lax";}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialLang = await readLang();

  return (
    <html lang={initialLang === "zh" ? "zh-Hant" : "en"} data-lang={initialLang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
        <meta property="og:title" content="After the Beep Studio" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LanguageProvider initialLang={initialLang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
