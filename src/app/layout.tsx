import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const philosopher = localFont({
  src: [
    { path: "../assets/fonts/philosopher-latin-400-normal.woff2", weight: "400" },
    { path: "../assets/fonts/philosopher-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-philosopher",
  display: "swap",
});

const hanken = localFont({
  src: "../assets/fonts/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
});

const title = "Vistara Construction & Real Estate | Construction in Indore";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.legalName,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${philosopher.variable} ${hanken.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
