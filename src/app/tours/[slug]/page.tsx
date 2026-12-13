import Image from "next/image";
import { notFound } from "next/navigation";
import { getTour, tours } from "@/data/tours";
import { fleet } from "@/data/fleet";
import { BUSINESS_ID, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, tripMessage } from "@/lib/contact";
import { JsonLd } from "@/components/JsonLd";
import { TripPlanner } from "@/components/TripPlanner";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppButton } from "@/components/ContactButtons";
import { Breadcrumbs, Section, SectionHeading, TourCard, VehicleCard } from "@/components/ui";
import { CalendarIcon, ClockIcon, RouteIcon } from "@/components/icons";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tours/[slug]">) {
  const t = getTour((await params).slug);
  if (!t) return {};
  return pageMetadata({ title: t.seoTitle, description: t.seoDescription, path: `/tours/${t.slug}`, image: t.image, keywords: t.keywords });
}

export default async function TourPage({ params }: PageProps<"/tours/[slug]">) {
  const t = getTour((await params).slug);
  if (!t) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Tours", path: "/tours" },
    { name: t.title, path: `/tours/${t.slug}` },
  ];
  const vehicles = fleet.filter((v) => t.recommended.includes(v.shortName));
  const msg = tripMessage({ tripType: t.title, from: "Lonavala" });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: t.title,
            description: t.summary,
            image: absoluteUrl(t.image),
            url: absoluteUrl(`/tours/${t.slug}`),
            touristType: ["Families", "Couples", "Groups"],
            provider: { "@id": BUSINESS_ID },
            itinerary: {
              "@type": "ItemList",
              itemListElement: t.stops.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: { "@type": "TouristAttraction", name: s.name, description: s.note },
              })),
            },
          },
        ]}
      />

      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-navy-950 text-white">
        <div className="hero-zoom absolute inset-0 -z-10">
          <Image src={t.image} alt={t.imageAlt} fill preload fetchPriority="high" sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/30" />
        <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-14 lg:px-8">
          <div className="text-white/80"><Breadcrumbs items={crumbs} /></div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">{t.kicker}</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-bold tracking-tight text-balance sm:text-7xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">{t.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Pill icon={<ClockIcon className="size-4" />}>{t.duration}</Pill>
            <Pill icon={<RouteIcon className="size-4" />}>{t.distance}</Pill>
            <Pill icon={<CalendarIcon className="size-4" />}>{t.bestSeason}</Pill>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Itinerary" title="Where we'll take you" />
            <ol className="relative mt-10 space-y-8 border-l-2 border-dashed border-gold-500/60 pl-8">
              {t.stops.map((s, i) => (
                <li key={s.name} className="reveal relative">
                  <span className="absolute top-0.5 -left-[2.85rem] grid size-8 place-items-center rounded-full bg-navy-900 text-sm font-bold text-gold-400 ring-4 ring-paper">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-ink">{s.name}</h3>
                  <p className="mt-1 text-lg text-ink-soft">{s.note}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-12 rounded-[28px] bg-gold-100 p-7">
              <h3 className="font-bold text-navy-900">Good to know</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-ink">
                {t.goodToKnow.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </div>
            <div className="mt-8">
              <WhatsAppButton size="lg" source="tour_inline" message={msg}>Book this tour</WhatsAppButton>
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <TripPlanner context={t.title} defaultTo={t.title} />
          </div>
        </div>
      </Section>

      {vehicles.length > 0 && (
        <Section className="bg-mist">
          <SectionHeading title="Recommended rides" lead="Pick by group size. Every vehicle comes with a local driver." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vehicles.map((v) => <VehicleCard key={v.slug} v={v} />)}
          </div>
        </Section>
      )}

      <section className="overflow-hidden py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading title="More from the Sahyadris" /></div>
        <div className="rail mt-10 flex gap-5 overflow-x-auto px-5 pb-4 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {tours.filter((o) => o.slug !== t.slug).map((o) => <TourCard key={o.slug} t={o} />)}
        </div>
      </section>

      <CtaBand message={msg} source="tour_cta" />
    </>
  );
}

function Pill({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-medium ring-1 ring-white/25 backdrop-blur-xl">
      {icon}{children}
    </span>
  );
}
