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

export const metadata: Metadata = {
  title: "TVTech — Sistemas web e SaaS sob medida",
  description:
    "Software house especializada em sistemas web sob medida e plataformas SaaS. Código próprio, arquitetura sólida e entrega contínua.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${orbitron.variable} ${shareTechMono.variable} ${jetbrainsMono.variable}`}>
      <body className="scanline-overlay">{children}</body>
    </html>
  );
}
