import "./globals.css";
import Header from "@/Components/Header";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Link from "next/link";
import {
  organizationId,
  serializeJsonLd,
  siteLogoPath,
  siteLogoUrl,
  siteName,
  siteUrl,
  websiteId,
} from "@/lib/site";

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
      { url: siteLogoPath, sizes: "2000x2000", type: "image/png" },
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: siteLogoPath,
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
    <html lang="en">
      <body className="bg-[#f7f5f0] text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />

        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-6xl mx-auto px-6 py-10">

            {/* Top Row */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">

              {/* Brand */}
              <div className="text-center md:text-left">
                <h2 className="text-xl font-extrabold tracking-tight font-serif">
                  SportsJira
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Stories. Analysis. Cricket.
                </p>
              </div>

              {/* Navigation */}
              <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-gray-600">
                <Link href="/" className="hover:text-green-700">Home</Link>
                <Link href="/?category=Cricket" className="hover:text-green-700">Cricket</Link>
                <Link href="/about-us" className="hover:text-green-700">About us</Link>
                <Link href="/contact" className="hover:text-green-700">Contact us</Link>
                <Link href="/terms" className="hover:text-green-700">Terms</Link>
                <Link href="/privacy-policy" className="hover:text-green-700">Privacy</Link>
              </nav>

            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 mt-8 pt-6 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} SportsJira. All rights reserved.
            </div>

          </div>
        </footer>

        <Analytics />
        <SpeedInsights />

      </body>
    </html>
  );
}