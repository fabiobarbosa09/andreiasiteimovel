import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { PwaInit } from "@/components/pwa-init";

import "./globals.css";
import "./no-blur.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Link House Visitas",
    template: "%s | Link House Visitas",
  },
  description:
    "PWA da Link House para imoveis, visitas, confirmacoes e diagnosticos pos-visita.",
  applicationName: "Link House Visitas",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Link House",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8fbff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <a className="skip-link" href="#main-content">
          Ir para o conteudo principal
        </a>
        <PwaInit />
        {children}
      </body>
    </html>
  );
}
