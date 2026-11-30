import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";

import "./globals.css";

import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/seo/gtm";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";
import { InstallPrompt } from "@/components/pwa/install-prompt";
import { ServiceWorkerRegister } from "@/components/pwa/sw-register";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — literature reviews, defended`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "literature review software",
    "systematic literature review tool",
    "evidence matrix",
    "research taxonomy",
    "PhD research software",
    "academic writing assistant",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — literature reviews, defended`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — literature reviews, defended`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  /**
   * Search-console ownership verification, served only when configured
   * (`GOOGLE_SITE_VERIFICATION` is the content value from the Search Console
   * "HTML tag" method; Bing's equivalent is optional). Keeps the verification
   * tag out of local and preview builds where it is meaningless.
   */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
    other: process.env.BING_SITE_VERIFICATION?.trim()
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION.trim() }
      : undefined,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1218",
  width: "device-width",
  initialScale: 1,
};

/**
 * Premium type pairing.
 *
 * - Fraunces: a display serif with real editorial character ("old-style
 *   press") for headlines and the wordmark — conveys the manuscript /
 *   academic-press heritage the product is built on.
 * - Inter: a neutral, highly legible UI sans for body and interface text.
 *
 * Both are self-hosted by next/font (no Google request at runtime), with
 * `display: swap` and preloaded subsets. The CSS variables are consumed in
 * globals.css as --font-serif / --font-sans so the whole app switches over.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans-body",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <GoogleTagManagerNoScript />
        <GoogleTagManager />
        {children}
        <InstallPrompt />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}