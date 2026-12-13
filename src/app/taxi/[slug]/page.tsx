import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRoute, routes } from "@/data/routes";
import { fleet } from "@/data/fleet";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { tripMessage } from "@/lib/contact";
import { JsonLd } from "@/components/JsonLd";
import { TripPlanner } from "@/components/TripPlanner";
import { Faq } from "@/components/Faq";
import { AppCabBanner } from "@/components/AppCabBanner";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, RouteCard, Section, SectionHeading } from "@/components/ui";
import { CheckIcon, ClockIcon, RouteIcon, SeatIcon } from "@/components/icons";

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

const titleOf = (r: { from: string; to: string }) => `${r.from} to ${r.to} Taxi`;

export async function generateMetadata({ params }: PageProps<"/taxi/[slug]">) {
  const r = getRoute((await params).slug);
  if (!r) return {};
  return pageMetadata({
    title: `${titleOf(r)} | Cab Booking, ${r.distanceKm} km`,
    description: `Book a ${r.from} to ${r.to} cab: ~${r.distanceKm} km, ${r.time} via ${r.via}. Swift Dzire, Ertiga, Innova Crysta, 12 seater Winger or bus. One-way & round trip. Instant quote on WhatsApp.`,
    path: `/taxi/${r.slug}`,
    image: r.image,
    keywords: [
      `${r.from} to ${r.to} taxi`.toLowerCase(),
      `${r.from} to ${r.to} cab`.toLowerCase(),
      `${r.from} to ${r.to} car rental`.toLowerCase(),
    ],
  });
}

export default async function RoutePage({ params }: PageProps<"/taxi/[slug]">) {
  const r = getRoute((await params).slug);
  if (!r) notFound();

  const title = titleOf(r);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Taxi routes", path: "/taxi" },
    { name: title, path: `/taxi/${r.slug}` },
  ];
  const isAirport = /airport/i.test(r.to + r.from);
  const rfaqs = [
    {
      q: `How long does a ${r.from} to ${r.to} taxi take?`,
      a: `About ${r.time} for roughly ${r.distanceKm} km via ${r.via}. Weekend and monsoon traffic on the ghats can add time, so we plan a buffer.`,
    },
    {
      q: `What does a ${r.from} to ${r.to} cab cost?`,
      a: `The fare depends on the vehicle, one-way or return, and the time of travel. Tolls and parking are usually charged at actuals. Send your date and group size on WhatsApp and we'll reply with an exact, all-inclusive quote.`,
    },
    isAirport
      ? { q: "Do you do early-morning and late-night airport pickups?", a: "Yes. Share your flight number and we'll time the pickup. For arrivals, your driver tracks the flight and waits." }
      : { q: "Can I book a round trip with waiting?", a: "Yes. Choose round trip and tell us how long you'll stay. Same-day returns and multi-day trips with driver stay are both available." },
  ];
  const others = routes.filter((o) => o.slug !== r.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: title,
            description: `Private taxi from ${r.from} to ${r.to}, ~${r.distanceKm} km via ${r.via}.`,
            path: `/taxi/${r.slug}`,
            image: r.image,
            serviceType: "Taxi service",
          }),
          faqJsonLd(rfaqs),
        ]}
      />
      <section className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-ink-soft"><Breadcrumbs items={crumbs} /></div>
          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <h1 className="text-5xl font-bold tracking-tight text-balance text-ink sm:text-6xl">
                {r.from} <span className="font-medium text-ink-soft">to</span> {r.to} taxi
              </h1>
              <p className="mt-5 text-xl leading-relaxed text-ink-soft">
                A private, door-to-door cab with a local driver. Sedans to 42-seat coaches.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                <Stat icon={<RouteIcon className="size-5" />} value={`~${r.distanceKm} km`} label="Distance" />
                <Stat icon={<ClockIcon className="size-5" />} value={r.time} label="Drive time" />
                <Stat icon={<SeatIcon className="size-5" />} value="1–42" label="Seats" />
              </div>
              <div className="reveal relative mt-8 aspect-[16/9] overflow-hidden rounded-[32px]">
                <Image src={r.image} alt={`On the road from ${r.from} to ${r.to}`} fill preload sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              </div>
              <ul className="mt-8 space-y-3">
                {[...r.highlights.slice(0, 3), `Via ${r.via}`].map((h) => (
                  <li key={h} className="flex items-start gap-3 text-lg text-ink">
                    <CheckIcon className="mt-1 size-5 shrink-0 text-whatsapp" />{h}
                  </li>
                ))}
              </ul>
              {(r.from === "Lonavala" || r.to === "Lonavala") && (
                <div className="mt-8"><AppCabBanner variant="card" source="route_appcab" /></div>
              )}
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <TripPlanner defaultFrom={r.from} defaultTo={r.to} tripType={isAirport ? "Airport transfer" : "Taxi"} context={title} />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading title="Pick your ride" lead={`Every vehicle runs ${r.from} to ${r.to}, one way or round trip.`} />
        <ul className="reveal mt-8 flex flex-wrap gap-2">
          {fleet.map((v) => (
            <li key={v.slug}>
              <Link
                href={`/fleet/${v.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-black/10 transition hover:bg-gold-100 hover:ring-gold-500"
              >
                {v.shortName}
                <span className="flex items-center gap-1 font-normal text-ink-soft"><SeatIcon className="size-3.5" />{v.seats}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Before you ride" />
          <Faq items={rfaqs} />
        </div>
      </Section>

      <Section>
        <SectionHeading title="Other popular routes" />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => <RouteCard key={o.slug} r={o} />)}
        </div>
      </Section>
      <CtaBand message={tripMessage({ from: r.from, to: r.to })} source="route_cta" />
    </>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-3xl bg-mist p-4 sm:p-5">
      <div className="text-navy-700">{icon}</div>
      <div className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">{value}</div>
      <div className="text-sm text-ink-soft">{label}</div>
    </div>
  );
}
