import type { Metadata } from "next";
import { Orbitron, Share_Tech_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-orbitron",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-share-tech-mono",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const viewport = { themeColor: "#0a0a0f" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName: "TVTech",
    title: "TVTech — Sales strategy and custom software",
    description: "Brazilian studio that improves your sales funnel and business, then builds the software: AI agents, SaaS, CRMs and landing pages.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TVTech" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  title: "TVTech — Sales strategy and custom software",
  description:
    "TVTech is a Brazilian studio that improves your sales funnel and business, then builds the software: AI agents, SaaS, CRMs and landing pages.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${shareTechMono.variable} ${jetbrainsMono.variable}`}>
      <body className="scanline-overlay">{children}</body>
    </html>
  );
}
