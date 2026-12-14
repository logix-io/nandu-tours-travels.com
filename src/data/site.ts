/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS DETAILS — edit this file to update the whole site.
 *  Every page, the WhatsApp/call buttons, SEO tags and Google
 *  structured data read from here.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "Nandu Tours and Travels",
  shortName: "Nandu Tours",
  legalName: "Nandu Tours and Travels",
  tagline: "Explore • Travel • Relax",
  url: "https://nandu-tours-travels.com",
  // Logo source: branding/brand_thakur_venture.png. logo = original colours (structured data),
  // logoLight = white-text version for dark backgrounds (footer). TODO(owner): add the website URL if there is one.
  poweredBy: {
    name: "Thakur Ventures",
    url: "",
    logo: "/brand/thakur-ventures.png",
    logoLight: "/brand/thakur-ventures-light.png",
  },

  // Same number for calls and WhatsApp.
  phone: "+918805354977", // used for "Call now" (tel: links, structured data)
  phoneDisplay: "+91 88053 54977",
  whatsapp: "918805354977", // country code + number, no "+" or spaces
  email: "", // optional, e.g. "bookings@nandu-tours-travels.com"

  address: {
    street: "", // TODO(owner): street / landmark, e.g. "Near Lonavala Railway Station"
    locality: "Lonavala",
    region: "Maharashtra",
    postalCode: "410401",
    country: "IN",
  },
  geo: { lat: 18.7546, lng: 73.4062 },
  // TODO(owner): confirm. Used in Google structured data.
  hours: "Open 24 hours, 7 days",
  openingHoursSpec: { opens: "00:00", closes: "23:59" },

  // TODO(owner): paste your Google Business Profile links once created/verified.
  googleBusinessUrl: "",
  googleReviewUrl: "", // the "Ask for reviews" link from Google Business Profile
  social: { instagram: "", facebook: "", youtube: "" },

  serviceArea: [
    "Lonavala", "Khandala", "Kamshet", "Pawna", "Talegaon", "Pune", "Pimpri-Chinchwad",
    "Mumbai", "Navi Mumbai", "Thane", "Panvel", "Khopoli", "Karjat", "Matheran",
  ],
} as const;

export type Site = typeof site;
