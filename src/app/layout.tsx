import type { Metadata, Viewport } from "next";
import { Kaushan_Script, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/data/site";
import { businessJsonLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LocationMap } from "@/components/LocationMap";
import { MobileActionBar } from "@/components/MobileActionBar";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const kaushan = Kaushan_Script({ variable: "--font-kaushan", subsets: ["latin"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Taxi & Cab Service in Lonavala | Nandu Tours and Travels",
    template: "%s | Nandu Tours",
  },
  description:
    "Local taxi and cab service in Lonavala (Lonavla) and Khandala: sightseeing tours, Mumbai & Pune airport cabs, outstation trips and 4 to 42 seater car and bus hire. 4.9★ on Google. Call or WhatsApp for a quote.",
  applicationName: site.name,
  keywords: [
    "taxi in lonavala", "cab in lonavala", "lonavala taxi service", "lonavla taxi", "lonavala sightseeing", "lonavala tourism", "car rental lonavala", "tours and travels lonavala",
    "lonavala sightseeing taxi", "lonavala to mumbai airport cab", "lonavala to pune taxi",
    "innova crysta on rent lonavala", "12 seater van lonavala", "bus hire lonavala", "12 seater winger lonavala",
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
    title: "Taxi & Cab Service in Lonavala | Nandu Tours and Travels",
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
        <LocationMap />
        <Footer />
        <MobileActionBar />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
