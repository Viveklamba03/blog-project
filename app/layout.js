import "./globals.css";
import { Faustina, Instrument_Sans, Red_Hat_Mono } from "next/font/google";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";
import ClarityAnalytics from "@/Components/ClarityAnalytics";
import GoogleTagManager, { GoogleTagManagerNoScript } from "@/Components/GoogleTagManager";
import {
  organizationId,
  serializeJsonLd,
  siteLogoPath,
  siteLogoUrl,
  siteName,
  siteUrl,
  websiteId,
} from "@/lib/site";

const faustina = Faustina({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-faustina",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export const viewport = {
  themeColor: "#FAF9F5",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sports News & Analysis",
    template: "%s | SportsJira",
  },
  description:
    "Read the latest sports news, cricket coverage, match analysis, series previews and player insights on SportsJira.",
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "sports",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "sports news",
    "cricket news",
    "cricket analysis",
    "match analysis",
    "player insights",
    "series previews",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title: "Sports News & Analysis | SportsJira",
    description:
      "The latest sports news, cricket coverage, match analysis and player insights.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SportsJira sports news" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sports News & Analysis | SportsJira",
    description:
      "The latest sports news, cricket coverage, match analysis and player insights.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteName,
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          "@id": `${siteUrl}/#logo`,
          url: siteLogoUrl,
          contentUrl: siteLogoUrl,
          width: 2000,
          height: 2000,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        url: siteUrl,
        inLanguage: "en-IN",
        publisher: { "@id": organizationId },
      },
    ],
  };

  return (
    <html lang="en" className={`${faustina.variable} ${instrumentSans.variable} ${redHatMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface font-body text-on-surface antialiased">
        <GoogleTagManagerNoScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <GoogleTagManager />
        <ClarityAnalytics />
      </body>
    </html>
  );
}
