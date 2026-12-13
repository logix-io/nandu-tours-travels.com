import type { Metadata } from "next";
import { site } from "@/data/site";
import { fleet } from "@/data/fleet";
import { faqs } from "@/data/content";
import { absoluteUrl } from "./contact";

export const BUSINESS_ID = absoluteUrl("/#business");

export const DEFAULT_OG = {
  url: "/brand/og.png",
  width: 1200,
  height: 630,
  alt: "Nandu Tours and Travels: your trusted taxi service in Lonavala",
};

/** Page metadata with canonical + Open Graph filled in consistently. */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  // A page-level openGraph replaces the inherited file-based image, so always set one.
  const images = [opts.image ? { url: opts.image, alt: opts.title } : DEFAULT_OG];
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: opts.path },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

const sameAs = [site.googleBusinessUrl, site.social.instagram, site.social.facebook, site.social.youtube].filter(Boolean);

/** The business entity. Google uses this for the knowledge panel & local results. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: site.name,
    alternateName: [site.shortName, "Nandu Tours & Travels Lonavala"],
    url: site.url,
    logo: absoluteUrl("/brand/nandu-logo.png"),
    image: [absoluteUrl("/brand/og.png"), absoluteUrl("/brand/nandu-cab.webp")],
    slogan: site.tagline,
    description:
      "Taxi, car rental and bus hire in Lonavala. Innova Crysta, Ertiga, Swift Dzire, Celerio, 12 seater Tata Winger and 20/32/42 seater coaches for sightseeing, airport transfers and outstation trips to Mumbai, Pune & beyond.",
    telephone: site.phone,
    ...(site.email ? { email: site.email } : {}),
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: site.openingHoursSpec.opens,
      closes: site.openingHoursSpec.closes,
    },
    areaServed: site.serviceArea.map((name) => ({ "@type": "City", name })),
    ...(sameAs.length && { sameAs }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vehicles for hire with driver",
      itemListElement: fleet.map((v) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${v.name} on rent with driver`,
          url: absoluteUrl(`/fleet/${v.slug}`),
        },
      })),
    },
    // No aggregateRating: Google treats self-published ratings on a LocalBusiness as
    // "self-serving" and ignores them. Real stars come from the Google Business Profile.
    parentOrganization: {
      "@type": "Organization",
      name: site.poweredBy.name,
      ...(site.poweredBy.url ? { url: site.poweredBy.url } : {}),
      ...(site.poweredBy.logo ? { logo: absoluteUrl(site.poweredBy.logo) } : {}),
    },
  };
}

export function faqJsonLd(items = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function serviceJsonLd(opts: { name: string; description: string; path: string; image?: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),
    ...(opts.image && { image: absoluteUrl(opts.image) }),
    provider: { "@id": BUSINESS_ID },
    areaServed: site.serviceArea.map((name) => ({ "@type": "City", name })),
  };
}
