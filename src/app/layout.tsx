import type { Metadata, Viewport } from "next";
import { Kaushan_Script, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/data/site";
import { businessJsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const kaushan = Kaushan_Script({ variable: "--font-kaushan", subsets: ["latin"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nandu Tours and Travels | Taxi, Car Rental & Bus Hire in Lonavala",
    template: "%s | Nandu Tours and Travels, Lonavala",
  },
  description:
    "Lonavala's trusted taxi & travels: Innova Crysta, Ertiga, Swift Dzire, 12 seater Winger and 20/32/42 seater buses with driver. Sightseeing, Mumbai & Pune airport transfers, outstation tours. Call or WhatsApp for an instant quote.",
  applicationName: site.name,
  keywords: [
    "taxi in lonavala", "lonavala taxi service", "car rental lonavala", "tours and travels lonavala",
    "lonavala sightseeing taxi", "lonavala to mumbai airport cab", "lonavala to pune taxi",
    "innova crysta on rent lonavala", "tempo traveller lonavala", "bus hire lonavala", "12 seater winger lonavala",
  ],
  authors: [{ name: site.poweredBy.name }],
  creator: site.poweredBy.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Nandu Tours and Travels | Taxi & Bus Hire in Lonavala",
    description: "Cars, vans and coaches with local drivers. Lonavala sightseeing, airport transfers and outstation trips.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true },
  category: "travel",
  // TODO(owner): after verifying in Google Search Console, paste the token here.
  // verification: { google: "..." },
};

export const viewport: Viewport = {
  themeColor: "#0b1a45",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${kaushan.variable} antialiased`}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <JsonLd data={businessJsonLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
