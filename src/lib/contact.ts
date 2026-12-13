import { site } from "@/data/site";

export const telHref = `tel:${site.phone}`;

/** wa.me deep link with a pre-filled message (opens the app on mobile, WhatsApp Web on desktop). */
export function whatsappHref(message?: string) {
  const text = message ?? `Hi ${site.shortName}, I'd like a quote for a trip.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type TripRequest = {
  from?: string;
  to?: string;
  date?: string;
  passengers?: number;
  vehicle?: string;
  tripType?: string;
  context?: string;
};

export function tripMessage(t: TripRequest) {
  const lines = [`Hi ${site.shortName}! I'd like a quote:`];
  if (t.context) lines.push(`• Enquiry: ${t.context}`);
  if (t.tripType) lines.push(`• Trip: ${t.tripType}`);
  if (t.from || t.to) lines.push(`• Route: ${t.from || "?"} → ${t.to || "?"}`);
  if (t.date) lines.push(`• Date: ${t.date}`);
  if (t.passengers) lines.push(`• Travellers: ${t.passengers}`);
  if (t.vehicle) lines.push(`• Vehicle: ${t.vehicle}`);
  lines.push("Please share the fare. Thanks!");
  return lines.join("\n");
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
