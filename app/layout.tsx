import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { siteConfig } from "@/lib/siteConfig";
import { getOrganizationJsonLd, getWebSiteJsonLd } from "@/lib/seo/jsonLd";

const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    {
      path: "./fonts/montserrat-cyrillic-ext.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-cyrillic.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-vietnamese.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-latin-ext.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
});

const kavoon = localFont({
  variable: "--font-kavoon-local",
  display: "swap",
  src: "./fonts/kavoon-latin.woff2",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  category: "education",
  classification: "Online Tutoring Service",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteConfig.url,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [
      {
        url: "/og-image-mathbridge.png",
        width: 1200,
        height: 630,
        alt: "MathBridge Academy – Expert 1-on-1 Online Tutoring | GCSE, WAEC, JAMB, SAT & A-Levels",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: ["/og-image-mathbridge.png"],
    creator: "@mathbridgeacademy",
    site: "@mathbridgeacademy",
  },
  // Icons are served via Next.js file-convention:
  // app/favicon.ico, app/icon.png, app/apple-icon.png
  // No manual icons block needed — Next.js auto-injects the correct <link> tags.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = getOrganizationJsonLd();
  const websiteJsonLd = getWebSiteJsonLd();

  return (
    // Browser extensions add attributes to <html> before React hydrates; this ignores them on this tag only
    <html
      lang="en"
      className={`${montserrat.variable} ${kavoon.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Preloader />
        <Navbar />
        <main className="flex-1 pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
