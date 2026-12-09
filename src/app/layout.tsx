import type { Metadata, Viewport } from "next";
import arLocale from "@/locales/ar.json";
import { SITE_URL } from "@/lib/siteConfig";
import {
  Playfair_Display,
  Outfit,
  Caveat,
  Amiri,
  Aref_Ruqaa,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["arabic"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

const arefRuqaa = Aref_Ruqaa({
  weight: ["400", "700"],
  subsets: ["arabic"],
  variable: "--font-aref-ruqaa",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: arLocale.meta.title,
    template: "%s | StudySync",
  },
  description: arLocale.meta.description,
  keywords: arLocale.meta.keywords,
  authors: [{ name: "StudySync Team" }],
  creator: "StudySync",
  publisher: "StudySync",
  icons: {
    icon: [
      { url: "/logo_light.png", media: "(prefers-color-scheme: light)" },
      { url: "/logo_dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/logo_light.png",
  },
  openGraph: {
    title: arLocale.meta.title,
    description: arLocale.meta.ogDescription,
    url: SITE_URL,
    siteName: "StudySync Academic Platform",
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StudySync - Comprehensive Smart Academic Platform",
    description:
      "A unified platform integrating courses, attendance, academic calendar, early risk warnings, and AI career track guidance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F6F0" },
    { media: "(prefers-color-scheme: dark)", color: "#11151C" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "StudySync",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: arLocale.meta.description,
  inLanguage: ["ar", "en"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${playfair.variable} ${amiri.variable} ${outfit.variable} ${ibmPlexArabic.variable} ${caveat.variable} ${arefRuqaa.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)] font-sans antialiased selection:bg-amber-300/40 selection:text-amber-950 paper-grain-overlay">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
