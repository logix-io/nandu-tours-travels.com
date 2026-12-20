import Image from "next/image";
import Link from "next/link";
import { tours } from "@/data/tours";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, Section, SectionHeading } from "@/components/ui";
import { ArrowRightIcon, ClockIcon, RouteIcon } from "@/components/icons";

export const metadata = pageMetadata({
  title: "Lonavala Sightseeing Tours & Packages by Cab",
  description:
    "Private Lonavala & Khandala sightseeing, monsoon waterfall drives, Lohagad & Karla Caves, Pawna Lake, Matheran, Mumbai darshan and Pune heritage tours by car or bus.",
  path: "/tours",
  image: "/images/places/tiger-point-lonavala.webp",
});

export default function ToursPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Tours", path: "/tours" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 text-ink-soft lg:px-8"><Breadcrumbs items={crumbs} /></div>
      </div>
      <Section className="!pt-10">
        <SectionHeading
          as="h1"
          eyebrow="Tours"
          title="Lonavala sightseeing tours and day trips."
          lead={<>Private tours by cab with hotel pickup and a local driver. Your group, your pace. New to the area? Start with our <Link href="/lonavala-places-to-visit" className="font-semibold text-navy-800 underline-offset-2 hover:underline">guide to places to visit in Lonavala</Link>.</>}
        />
        <div className="mt-14 space-y-6">
          {tours.map((t, i) => (
            <Link
              key={t.slug}
              href={`/tours/${t.slug}`}
              className="group reveal grid overflow-hidden rounded-[32px] bg-white ring-1 ring-black/5 transition duration-500 ease-apple hover:shadow-[0_24px_48px_-16px_rgb(11_26_69/0.25)] md:grid-cols-2"
            >
              <div className={`relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-80 ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={t.image} alt={t.imageAlt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-apple group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">{t.kicker}</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.summary}</p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-ink">
                  <span className="flex items-center gap-1.5"><ClockIcon className="size-4 text-navy-700" />{t.duration}</span>
                  <span className="flex items-center gap-1.5"><RouteIcon className="size-4 text-navy-700" />{t.distance}</span>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy-800">
                  See the itinerary <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand title="Want something custom?" lead="Mix and match stops, add a night in Mahabaleshwar, or plan a multi-day trip. Tell us what you have in mind." source="tours_cta" />
    </>
  );
}
