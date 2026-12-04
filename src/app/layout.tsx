import type { Metadata } from "next";
import Script from "next/script";
import { Figtree, Unbounded } from "next/font/google";
import {
  buildAbsoluteUrl,
  openGraphImage,
  siteDescription,
  siteLocale,
  siteName,
  siteUrl,
} from "@/lib/seo";
import { getPublicLocale } from "@/i18n/public/locale.server";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  applicationName: siteName,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: siteLocale,
    siteName,
    title: siteName,
    description: siteDescription,
    ...(siteUrl ? { url: siteUrl.toString() } : {}),
    images: [
      {
        url: buildAbsoluteUrl(openGraphImage.path),
        width: openGraphImage.width,
        height: openGraphImage.height,
        type: openGraphImage.type,
        alt: openGraphImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [
      {
        url: buildAbsoluteUrl(openGraphImage.path),
        width: openGraphImage.width,
        height: openGraphImage.height,
        alt: openGraphImage.alt,
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getPublicLocale();

  return (
    <html lang={locale} className={`${unbounded.variable} ${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5S35ZWHW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-5S35ZWHW');`}
        </Script>
      </body>
    </html>
  );
}
