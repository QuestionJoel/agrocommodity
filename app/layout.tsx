import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const bodyFont = localFont({ src: "./fonts/manrope-latin.woff2", weight: "200 800", variable: "--font-body", display: "swap" });
const headingFont = localFont({ src: "./fonts/playfair-display-latin.woff2", weight: "400 900", variable: "--font-heading", display: "swap" });

export const metadata: Metadata = {
  title: "Afro Commodities | Agricultural Sourcing in Nigeria",
  description: "Explore agricultural commodity sourcing, brokerage and trade support from Nigeria with Afro Commodities, a brand of Bold Gab Ayomikun Investment Limited.",
  openGraph: {
    title: "Afro Commodities | Connecting African Agriculture to Global Markets",
    description: "Agricultural commodity sourcing, brokerage and trade support from Nigeria.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
