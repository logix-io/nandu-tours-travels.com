/**
 * One-way & round-trip taxi routes. Each becomes an SEO landing page at
 * /taxi/<slug>, targeting searches like "lonavala to mumbai airport cab".
 * Distances/times are approximate road figures. Adjust from experience.
 */
export type Route = {
  slug: string;
  from: string;
  to: string;
  distanceKm: number;
  time: string;
  via: string;
  highlights: string[];
  image: string;
  popular?: boolean;
};

export const routes: Route[] = [
  {
    slug: "lonavala-to-mumbai-airport-taxi",
    from: "Lonavala", to: "Mumbai Airport", distanceKm: 95, time: "2–2.5 hrs",
    via: "Mumbai–Pune Expressway",
    highlights: ["Flight-time tracking: tell us your flight, we plan the buffer", "Terminal 1 & Terminal 2 drops", "Night and early-morning departures"],
    image: "/images/places/mumbai-pune-expressway.webp", popular: true,
  },
  {
    slug: "lonavala-to-pune-airport-taxi",
    from: "Lonavala", to: "Pune Airport", distanceKm: 78, time: "1.5–2 hrs",
    via: "Old Mumbai–Pune Highway / Expressway",
    highlights: ["Pickups from Lonavala, Khandala & Kamshet", "Flight-time planning"],
    image: "/images/places/pune-lonavala-ghats.webp", popular: true,
  },
  {
    slug: "lonavala-to-mumbai-taxi",
    from: "Lonavala", to: "Mumbai", distanceKm: 100, time: "2–3 hrs",
    via: "Mumbai–Pune Expressway",
    highlights: ["Drops anywhere in Mumbai, Thane or Navi Mumbai", "Sedan, SUV, van or bus"],
    image: "/images/places/gateway-of-india-mumbai.webp", popular: true,
  },
  {
    slug: "lonavala-to-pune-taxi",
    from: "Lonavala", to: "Pune", distanceKm: 66, time: "1.5 hrs",
    via: "Old Mumbai–Pune Highway",
    highlights: ["Pune station, Hinjewadi, Kharadi & PCMC drops", "Same-day return available"],
    image: "/images/places/shaniwar-wada-pune.webp", popular: true,
  },
  {
    slug: "mumbai-to-lonavala-taxi",
    from: "Mumbai", to: "Lonavala", distanceKm: 100, time: "2–3 hrs",
    via: "Mumbai–Pune Expressway",
    highlights: ["Airport & home pickups across Mumbai", "Drop at your Lonavala hotel, villa or resort"],
    image: "/images/places/tiger-point-panorama.webp", popular: true,
  },
  {
    slug: "pune-to-lonavala-taxi",
    from: "Pune", to: "Lonavala", distanceKm: 66, time: "1.5 hrs",
    via: "Old Mumbai–Pune Highway",
    highlights: ["Pickup from Pune airport, station or home", "Weekend getaways & resort drops"],
    image: "/images/places/lions-point-sunset.webp", popular: true,
  },
  {
    slug: "lonavala-to-mahabaleshwar-taxi",
    from: "Lonavala", to: "Mahabaleshwar", distanceKm: 180, time: "4–4.5 hrs",
    via: "Pune & Wai",
    highlights: ["Panchgani stop on the way", "2-day round trips with driver stay"],
    image: "/images/places/pune-lonavala-ghats.webp",
  },
  {
    slug: "lonavala-to-shirdi-taxi",
    from: "Lonavala", to: "Shirdi", distanceKm: 250, time: "5–6 hrs",
    via: "Pune–Nashik Highway or Ahmednagar",
    highlights: ["Darshan trips with an overnight halt", "Add Shani Shingnapur on the same trip"],
    image: "/images/places/mumbai-pune-expressway.webp",
  },
  {
    slug: "lonavala-to-alibag-taxi",
    from: "Lonavala", to: "Alibag", distanceKm: 115, time: "3 hrs",
    via: "Khopoli & Pen",
    highlights: ["Beach weekends at Alibag, Kashid & Nagaon", "Murud-Janjira add-on"],
    image: "/images/places/pawna-lake.webp",
  },
  {
    slug: "lonavala-to-imagica-taxi",
    from: "Lonavala", to: "Imagica, Khopoli", distanceKm: 25, time: "40 mins",
    via: "Old Mumbai–Pune Highway",
    highlights: ["Drop and evening pickup", "Wingers & buses for school groups"],
    image: "/images/places/pune-lonavala-ghats.webp",
  },
];

export function getRoute(slug: string) {
  return routes.find((r) => r.slug === slug);
}
