import type { MetadataRoute } from "next";
import { fleet } from "@/data/fleet";
import { tours } from "@/data/tours";
import { routes } from "@/data/routes";
import { gallery } from "@/data/gallery";
import { absoluteUrl } from "@/lib/contact";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly", images?: string[]) => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
    ...(images && { images: images.map((i) => absoluteUrl(i)) }),
  });
  return [
    page("/", 1, "weekly", ["/images/places/pawna-view-from-lohagad.webp"]),
    page("/fleet", 0.9, "monthly", gallery.map((g) => g.src)),
    page("/tours", 0.9),
    page("/lonavala-places-to-visit", 0.9, "monthly", ["/images/places/tiger-point-lonavala.webp", "/images/places/bhushi-dam.webp", "/images/places/karla-caves.webp"]),
    page("/taxi", 0.9),
    page("/group-bus-hire", 0.8),
    page("/contact", 0.7),
    page("/ola-uber-lonavala", 0.8, "monthly", ["/brand/nandu-cab.webp"]),
    ...fleet.map((v) => page(`/fleet/${v.slug}`, 0.8, "monthly", v.image ? [v.image] : undefined)),
    ...tours.map((t) => page(`/tours/${t.slug}`, 0.8, "monthly", [t.image])),
    ...routes.map((r) => page(`/taxi/${r.slug}`, r.popular ? 0.8 : 0.7)),
  ];
}
