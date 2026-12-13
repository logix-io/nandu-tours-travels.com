/**
 * "Step inside" gallery: cabin photos, one per vehicle where we have one.
 *
 * TODO(owner): replace these with photos of YOUR OWN vehicles' interiors (clean, daylight,
 * doors open, seats visible). Drop them in /public/images/gallery/, update `src`, `width`,
 * `height`, and set `representative: false`. Your own photos convert far better than stock.
 * Current photos are licensed from Wikimedia Commons (see /image-credits).
 */
export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
  vehicleSlug: string;
  /** true = shows the model, not our own vehicle */
  representative: boolean;
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/gallery/dzire-cockpit.webp",
    width: 1600,
    height: 742,
    alt: "Inside the Maruti Swift Dzire taxi: dual-tone dashboard, touchscreen and automatic gear lever",
    title: "Swift Dzire",
    caption: "Dual-tone cabin with a touchscreen. Easy on long expressway runs.",
    vehicleSlug: "swift-dzire-taxi-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/ertiga-dashboard.webp",
    width: 1600,
    height: 1008,
    alt: "Inside the Maruti Suzuki Ertiga: wood-finish dashboard, touchscreen and fabric seats",
    title: "Ertiga",
    caption: "Three rows for six, with AC that reaches the back.",
    vehicleSlug: "ertiga-on-rent-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/celerio-dashboard.webp",
    width: 1600,
    height: 880,
    alt: "Inside the Maruti Celerio hatchback taxi: clean dashboard and air-conditioning controls",
    title: "Celerio",
    caption: "Simple, clean and cool for quick local hops.",
    vehicleSlug: "celerio-taxi-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/mini-coach-cabin.webp",
    width: 1600,
    height: 1200,
    alt: "Inside a 20 seater mini coach: cushioned seats, overhead luggage racks and roof AC",
    title: "20 seater mini coach",
    caption: "Cushioned seats and overhead racks for the whole group's bags.",
    vehicleSlug: "20-seater-bus-hire-lonavala",
    representative: true,
  },
];

export const galleryFor = (vehicleSlug: string) => gallery.find((g) => g.vehicleSlug === vehicleSlug);
