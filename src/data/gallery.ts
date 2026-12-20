/**
 * "Step inside" gallery: passenger-seat photos (what customers sit in), one per vehicle.
 *
 * TODO(owner): replace these with photos of YOUR OWN vehicles' interiors (clean, daylight,
 * doors open, seats visible). Drop them in /public/images/gallery/, update `src`, `width`,
 * `height`, and set `representative: false`. Your own photos convert far better than stock.
 * Car and mini coach photos were supplied by the owner. The premium coach photo is from Wikimedia Commons (see /image-credits).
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
    src: "/images/gallery/innova-crysta-captain-seats.webp",
    width: 1920,
    height: 1080,
    alt: "Middle row of the Toyota Innova Crysta: two tan and black leather captain seats with a walkway to the third row",
    title: "Innova Crysta",
    caption: "Captain seats in the middle row, with a walkway to the back.",
    vehicleSlug: "innova-crysta-on-rent-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/swift-dzire-rear-seat.webp",
    width: 1920,
    height: 1079,
    alt: "Back seat of the Maruti Swift Dzire: beige bench seat with headrests and seat belts for three",
    title: "Swift Dzire",
    caption: "A wide beige back seat with headrests and belts for three.",
    vehicleSlug: "swift-dzire-taxi-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/ertiga-second-row-seats.webp",
    width: 1920,
    height: 1080,
    alt: "Second row of the Maruti Suzuki Ertiga: beige fabric seats with a centre armrest, seen through the open side door",
    title: "Ertiga",
    caption: "A roomy second row with an armrest, and easy access to the third.",
    vehicleSlug: "ertiga-on-rent-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/celerio-rear-seat.webp",
    width: 1920,
    height: 1079,
    alt: "Back seat of the Maruti Celerio: dark fabric bench seat with headrests",
    title: "Celerio",
    caption: "A comfortable back seat for quick local hops.",
    vehicleSlug: "celerio-taxi-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/mini-coach-passenger-seats.webp",
    width: 500,
    height: 325,
    alt: "Inside a mini coach: rows of individual cushioned seats either side of the aisle, with overhead luggage racks",
    title: "20 seater mini coach",
    caption: "Individual cushioned seats and overhead racks for everyone's bags.",
    vehicleSlug: "20-seater-bus-hire-lonavala",
    representative: true,
  },
  {
    src: "/images/gallery/premium-coach-cabin.webp",
    width: 1600,
    height: 899,
    alt: "Inside a premium AC coach: rows of push-back seats either side of a lit aisle",
    title: "Premium coach",
    caption: "Push-back seats, AC and a big luggage hold for 32 or 42.",
    vehicleSlug: "42-seater-bus-hire-lonavala",
    representative: true,
  },
];

export const galleryFor = (vehicleSlug: string) => gallery.find((g) => g.vehicleSlug === vehicleSlug);
