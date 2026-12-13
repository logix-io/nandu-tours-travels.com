export type VehicleCategory = "car" | "van" | "bus";

export type Vehicle = {
  slug: string;
  name: string;
  shortName: string;
  category: VehicleCategory;
  type: string;
  seats: number;
  bags: number;
  /** Photo path under /public. Vehicles without one render the built-in illustration. */
  image?: string;
  /** Illustration style used when there is no photo. */
  art?: "van" | "minicoach" | "coach";
  imageAlt: string;
  /** True when the photo shows the model, not this operator's own vehicle. */
  representative: boolean;
  tagline: string;
  idealFor: string[];
  features: string[];
  description: string;
  /** TODO(owner): starting fare per km in INR. Leave undefined to show "Get a quote". */
  ratePerKm?: number;
  seoTitle: string;
  seoDescription: string;
};

export const fleet: Vehicle[] = [
  {
    slug: "innova-crysta-on-rent-lonavala",
    name: "Toyota Innova Crysta",
    shortName: "Innova Crysta",
    category: "car",
    type: "Premium MUV",
    seats: 7,
    bags: 4,
    image: "/images/fleet/toyota-innova-crysta.webp",
    imageAlt: "White Toyota Innova Crysta with yellow commercial plate, on rent in Lonavala with driver",
    representative: true,
    tagline: "The road-trip benchmark.",
    idealFor: ["Families", "Airport transfers", "Mumbai & Pune trips", "Outstation tours"],
    features: ["Captain seats", "Dual AC with rear vents", "Generous boot", "Smooth on ghats"],
    description:
      "India's favourite family tourer. The Innova Crysta pairs a quiet, refined cabin with real luggage space, which makes it the first choice for Mumbai airport runs, Pune transfers and multi-day trips to Mahabaleshwar or Shirdi.",
    seoTitle: "Innova Crysta on Rent in Lonavala with Driver",
    seoDescription:
      "Hire a Toyota Innova Crysta with driver in Lonavala for Mumbai airport, Pune, Mahabaleshwar and outstation trips. 7 seats, captain seats, dual AC. Call or WhatsApp for an instant quote.",
  },
  {
    slug: "ertiga-on-rent-lonavala",
    name: "Maruti Suzuki Ertiga",
    shortName: "Ertiga",
    category: "car",
    type: "MUV",
    seats: 6,
    bags: 3,
    image: "/images/fleet/maruti-ertiga.webp",
    imageAlt: "White Maruti Suzuki Ertiga taxi with yellow commercial plate for hire in Lonavala",
    representative: true,
    tagline: "Room for everyone. Easy on the budget.",
    idealFor: ["Small groups", "Lonavala sightseeing", "Station pickups"],
    features: ["3-row seating", "Rear AC vents", "Fuel efficient", "Comfortable for 6"],
    description:
      "The Ertiga seats six in comfort and keeps the fare friendly. It suits families and friend groups doing a Lonavala–Khandala sightseeing day or a run to Pune.",
    seoTitle: "Ertiga Taxi on Rent in Lonavala | 6+1 Seater",
    seoDescription:
      "Book a Maruti Ertiga 6+1 seater taxi in Lonavala for sightseeing, Pune and Mumbai drops. Budget-friendly family car with driver. Instant quote on WhatsApp.",
  },
  {
    slug: "swift-dzire-taxi-lonavala",
    name: "Maruti Suzuki Swift Dzire",
    shortName: "Swift Dzire",
    category: "car",
    type: "Sedan",
    seats: 4,
    bags: 2,
    image: "/images/fleet/maruti-swift-dzire.webp",
    imageAlt: "White Maruti Swift Dzire sedan taxi with yellow commercial plate in Lonavala",
    representative: true,
    tagline: "The smart sedan for every trip.",
    idealFor: ["Couples", "Business travel", "Airport drops", "One-way trips"],
    features: ["Spacious boot", "Air conditioned", "Smooth highway ride", "Great value"],
    description:
      "A comfortable sedan with a proper boot, ideal for two to four travellers heading to Mumbai, Pune or the airport.",
    seoTitle: "Swift Dzire Taxi in Lonavala | Sedan Cab with Driver",
    seoDescription:
      "Hire a Swift Dzire sedan taxi in Lonavala for Mumbai airport, Pune and local sightseeing. Clean AC cab, experienced driver, instant WhatsApp booking.",
  },
  {
    slug: "celerio-taxi-lonavala",
    name: "Maruti Suzuki Celerio",
    shortName: "Celerio",
    category: "car",
    type: "Hatchback",
    seats: 4,
    bags: 1,
    image: "/images/fleet/maruti-celerio.webp",
    imageAlt: "White Maruti Celerio hatchback cab with yellow commercial plate for local trips in Lonavala",
    representative: true,
    tagline: "Nimble for local hops.",
    idealFor: ["Local errands", "Station pickups", "Solo & couples"],
    features: ["Lowest fares", "Easy in town traffic", "Air conditioned"],
    description:
      "Our most economical ride. It's perfect for quick hops around Lonavala and Khandala, railway station pickups and short local trips.",
    seoTitle: "Celerio Cab in Lonavala | Cheapest Local Taxi",
    seoDescription:
      "Affordable Celerio hatchback taxi in Lonavala for local trips, railway station pickups and short drops. Call or WhatsApp to book.",
  },
  {
    slug: "tata-winger-12-seater-hire-lonavala",
    name: "Tata Winger 12 Seater",
    shortName: "Winger 12",
    category: "van",
    type: "Luxury van",
    seats: 12,
    bags: 8,
    art: "van",
    imageAlt: "White Tata Winger 12 seater van for group travel from Lonavala",
    representative: false,
    tagline: "One van. The whole gang.",
    idealFor: ["Group sightseeing", "Corporate offsites", "Wedding guests", "Pilgrimages"],
    features: ["12 reclining seats", "Roof AC", "Push-back seats", "Luggage carrier"],
    description:
      "Keep the group together. The Winger fits twelve with luggage, making it the go-to for resort transfers, corporate offsites and family trips to Shirdi or Mahabaleshwar.",
    seoTitle: "12 Seater Tata Winger on Rent in Lonavala",
    seoDescription:
      "Book a 12 seater Tata Winger in Lonavala for group tours, corporate offsites, weddings and Mumbai/Pune transfers. Push-back seats, AC. Get a quote on WhatsApp.",
  },
  {
    slug: "20-seater-bus-hire-lonavala",
    name: "20 Seater Mini Coach",
    shortName: "Coach 20",
    category: "bus",
    type: "Mini coach",
    seats: 20,
    bags: 14,
    art: "minicoach",
    imageAlt: "White 20 seater mini coach bus for hire in Lonavala",
    representative: false,
    tagline: "Mid-size groups, full comfort.",
    idealFor: ["School & college trips", "Office outings", "Wedding shuttles"],
    features: ["Push-back seats", "AC", "Music system", "Experienced coach driver"],
    description:
      "The right size for a department outing, a school trip or a wedding shuttle between the venue and hotels.",
    seoTitle: "20 Seater Bus on Rent in Lonavala | Mini Coach Hire",
    seoDescription:
      "Hire a 20 seater mini bus in Lonavala for school trips, corporate outings and weddings. AC push-back seats. Mumbai, Pune & outstation. WhatsApp for rates.",
  },
  {
    slug: "32-seater-bus-hire-lonavala",
    name: "32 Seater Coach",
    shortName: "Coach 32",
    category: "bus",
    type: "Coach",
    seats: 32,
    bags: 24,
    art: "coach",
    imageAlt: "White 32 seater tourist bus for hire in Lonavala",
    representative: false,
    tagline: "Big trips, sorted.",
    idealFor: ["Corporate offsites", "Wedding baraat", "Tour groups"],
    features: ["Push-back seats", "AC", "Large luggage hold", "PA & music system"],
    description:
      "Lonavala's resorts host offsites and weddings every week. Our 32 seater moves your whole team or guest list between Mumbai, Pune and the venue in one go.",
    seoTitle: "32 Seater Bus Hire in Lonavala | Tourist Coach",
    seoDescription:
      "Book a 32 seater AC tourist bus in Lonavala for corporate offsites, weddings and group tours to Mumbai, Pune, Shirdi & more. Instant quote on WhatsApp.",
  },
  {
    slug: "42-seater-bus-hire-lonavala",
    name: "42 Seater Coach",
    shortName: "Coach 42",
    category: "bus",
    type: "Large coach",
    seats: 42,
    bags: 32,
    art: "coach",
    imageAlt: "White 42 seater luxury coach bus for hire in Lonavala",
    representative: false,
    tagline: "Everyone. Everything. One coach.",
    idealFor: ["Large events", "Pilgrimage tours", "Company picnics", "Sports teams"],
    features: ["Push-back seats", "AC", "Large luggage hold", "Experienced crew"],
    description:
      "Our largest coach, built for company picnics, pilgrimages and big events. Every seat is push-back and there's room for everyone's bags.",
    seoTitle: "42 Seater Bus on Rent in Lonavala | Large Coach Hire",
    seoDescription:
      "Hire a 42 seater AC coach in Lonavala for company picnics, pilgrimages and large events. Mumbai, Pune and outstation. Call or WhatsApp for rates.",
  },
];

export const categoryLabel: Record<VehicleCategory, string> = {
  car: "Cars",
  van: "Vans",
  bus: "Buses",
};

export function getVehicle(slug: string) {
  return fleet.find((v) => v.slug === slug);
}

/** Smallest vehicle that fits the group (falls back to the largest). */
export function recommendVehicle(passengers: number) {
  // Same seat count: prefer the one with more luggage room (Dzire over Celerio).
  const sorted = [...fleet].sort((a, b) => a.seats - b.seats || b.bags - a.bags);
  return sorted.find((v) => v.seats >= passengers) ?? sorted[sorted.length - 1];
}
