import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dears-crown-recruit-lp.vercel.app"),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  applicationName: siteConfig.seo.siteName,
  openGraph: {
    url: "https://dears-crown-recruit-lp.vercel.app",
    type: "website",
    locale: "ja_JP",
    siteName: siteConfig.seo.siteName,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 864,
        height: 1820,
        alt: "DEAR'S CROWN 採用情報",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <head>
        <link
          rel="preload"
          href={siteConfig.hero.videoSrc}
          as="video"
          type="video/mp4"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
