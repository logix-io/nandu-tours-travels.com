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
  url: "https://www.nandu-tours-travels.com", // must match the address Vercel serves (the bare domain redirects here)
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
    street: "Bungalow No 40, Valvet Country Hotel, Vikas Valley, Gavliwada", // as on the Google Business Profile
    locality: "Lonavala",
    region: "Maharashtra",
    postalCode: "410401",
    country: "IN",
  },
  geo: { lat: 18.7561443, lng: 73.4089892 }, // the Google Maps pin
  // TODO(owner): confirm. Used in Google structured data.
  hours: "Open 24 hours, 7 days",
  openingHoursSpec: { opens: "00:00", closes: "23:59" },

  // Google Business Profile (Maps listing). The map embed and "Get directions" use the listing name + pin.
  googleBusinessUrl:
    "https://www.google.com/maps/place/Nandu+Tours+And+Travels/@18.7561443,73.4089892,17z/data=!4m6!3m5!1s0x3be801238929ade3:0x6d9d6ced4672325c!8m2!3d18.7561443!4d73.4089892",
  googleMapsName: "Nandu Tours And Travels",
  googleReviewUrl: "", // the "Ask for reviews" link from Google Business Profile
  social: { instagram: "", facebook: "", youtube: "" },

  serviceArea: [
    "Lonavala", "Khandala", "Kamshet", "Pawna", "Talegaon", "Pune", "Pimpri-Chinchwad",
    "Mumbai", "Navi Mumbai", "Thane", "Panvel", "Khopoli", "Karjat", "Matheran",
  ],
} as const;

export type Site = typeof site;
