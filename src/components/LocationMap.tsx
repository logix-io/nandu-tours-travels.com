import { site } from "@/data/site";
import { ArrowRightIcon, PinIcon, StarIcon } from "./icons";

const { lat, lng } = site.geo;
// Keyless Google Maps embed: searching the listing name near the pin shows the business card (name, address, rating).
const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.googleMapsName)}&ll=${lat},${lng}&z=16&hl=en&output=embed`;
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
const address = [site.address.street, site.address.locality, `${site.address.region} ${site.address.postalCode}`].join(", ");

/** "Find us" map, shown above the footer on every page. The iframe loads only when scrolled near. */
export function LocationMap() {
  return (
    <section aria-labelledby="find-us" className="bg-navy-100/60">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-12 lg:px-8">
        <div>
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-navy-700">Find us</p>
          <h2 id="find-us" className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Our base in Lonavala.</h2>
          <p className="mt-5 flex gap-3 text-lg leading-relaxed text-ink-soft">
            <PinIcon className="mt-1 size-6 shrink-0 text-gold-500" />
            <span>{address}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Get directions <ArrowRightIcon className="size-5" />
            </a>
            <a
              href={site.googleBusinessUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 bg-white px-6 py-3 font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
            >
              <StarIcon className="size-5 text-gold-500" /> Reviews on Google
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl bg-navy-100 shadow-xl ring-1 ring-navy-900/10">
          <iframe
            src={embedSrc}
            title={`Map: ${site.name}, ${site.address.locality}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block aspect-[4/3] w-full border-0 sm:aspect-[16/9]"
          />
        </div>
      </div>
    </section>
  );
}
