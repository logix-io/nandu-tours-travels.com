import { site } from "./site";

export type Review = {
  name: string;
  /** e.g. "Mumbai", "Family trip to Shirdi" */
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO date the review was posted */
  date: string;
  source: "Google" | "WhatsApp" | "JustDial" | "Other";
};

/**
 * TODO(owner): copy REAL reviews here (with the customer's permission),
 * ideally from your Google Business Profile. Never invent reviews: it is
 * against Google's policies and Indian consumer-protection rules on fake
 * reviews (BIS IS 19000:2022 / CCPA guidelines).
 * While this list is empty, the site shows a "Review us on Google" panel instead.
 */
export const reviews: Review[] = [];

export const faqs = [
  {
    q: "How do I book a taxi in Lonavala?",
    a: "Call or WhatsApp us with your pickup, destination, date and number of travellers. We reply with the right vehicle and a clear fare.",
  },
  {
    q: "Can I book Ola or Uber in Lonavala?",
    a: "Not for pickups. Local taxi rules stop Ola, Uber and cabs from outside Lonavala from picking up passengers inside the town, so app bookings usually find no car. Book a local, permitted cab instead: one WhatsApp message to us gets you a confirmed car and fare.",
  },
  {
    q: "Which vehicle is right for my group?",
    a: "Up to 4: Swift Dzire or Celerio. 5 to 6: Ertiga. 7 with luggage: Innova Crysta. 8 to 12: Tata Winger. Larger groups: our 20, 32 and 42 seater coaches.",
  },
  {
    q: "Do you do Mumbai and Pune airport transfers?",
    a: "Yes, including early-morning and late-night flights. Share your flight time and we plan the pickup with a buffer for traffic.",
  },
  {
    q: "Are tolls, parking and driver allowance included?",
    a: "Your quote lists exactly what is included. Tolls, parking and state permits are usually paid at actuals, and a driver night allowance applies on overnight trips.",
  },
  {
    q: "Do you offer Lonavala sightseeing tours?",
    a: "Yes. Our full-day tour covers Tiger Point, Lion's Point, Bhushi Dam and Karla Caves with hotel pickup. We also run waterfall drives, fort trips and day trips to Matheran, Mumbai and Pune.",
  },
  {
    q: "Can you arrange buses for weddings and offsites?",
    a: "Yes. Our 12 seater Wingers and 20, 32 and 42 seater coaches shuttle guests between Mumbai, Pune, the station and Lonavala resorts.",
  },
  {
    q: "Which areas do you serve?",
    a: `We're based in ${site.address.locality} and serve ${site.serviceArea.join(", ")}, plus outstation trips across Maharashtra.`,
  },
];

/** The tolls question, reused on vehicle pages. */
export const tollsFaq = faqs.find((f) => f.q.startsWith("Are tolls"))!;

/**
 * Ola / Uber / outside cabs can't pick up inside Lonavala. A big reason visitors search for a local taxi.
 * Sources are shown on /ola-uber-lonavala. TODO(owner): keep this in line with the current local rules.
 */
export const appCabNotice = {
  short: "Ola, Uber and outside cabs can't pick up in Lonavala.",
  cta: "Book a local, permitted Nandu cab instead.",
  sources: [
    {
      name: "Business Standard (2017): You can't book Ola, Uber while returning from Lonavala",
      url: "https://www.business-standard.com/article/economy-policy/you-can-t-book-ola-uber-while-returning-from-lonavala-any-more-here-s-why-117103000167_1.html",
    },
    {
      name: "Inc42 (2017): Cab services to shut outgoing services in Lonavala",
      url: "https://inc42.com/buzz/ola-uber-cab-services-lonavala-ban/",
    },
    {
      name: "The Bridge Chronicle: Ola, Uber online taxi services banned in Lonavala",
      url: "https://www.thebridgechronicle.com/news/ola-uber-online-taxi-services-banned-in-lonavala",
    },
  ],
};

export const promises = [
  { title: "Local drivers", body: "Born in these ghats. They know every viewpoint, shortcut and monsoon closure." },
  { title: "Clean white cabs", body: "Commercial yellow-plate vehicles, cleaned and checked before every trip." },
  { title: "Clear fares", body: "Tolls, parking and allowances explained upfront. No surprises at drop-off." },
];

/** The four services from the brand banner, each linked to its best landing page. */
export const services = [
  { key: "sightseeing", title: "Sightseeing tours", body: "Lonavala, Khandala, forts and waterfalls.", href: "/tours" },
  { key: "airport", title: "Airport transfers", body: "Mumbai and Pune airports, timed to your flight.", href: "/taxi/lonavala-to-mumbai-airport-taxi" },
  { key: "outstation", title: "Outstation trips", body: "One way or round trip, across Maharashtra.", href: "/taxi" },
  { key: "groups", title: "Group & bus hire", body: "12 to 42 seats for weddings and offsites.", href: "/group-bus-hire" },
] as const;
