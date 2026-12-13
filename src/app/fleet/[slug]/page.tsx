import Image from "next/image";
import { notFound } from "next/navigation";
import { galleryFor } from "@/data/gallery";
import { fleet, getVehicle } from "@/data/fleet";
import { tollsFaq } from "@/data/content";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { tripMessage } from "@/lib/contact";
import { JsonLd } from "@/components/JsonLd";
import { TripPlanner } from "@/components/TripPlanner";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { CallButton, WhatsAppButton } from "@/components/ContactButtons";
import { Breadcrumbs, Section, SectionHeading, VehicleCard, VehicleVisual } from "@/components/ui";
import { BagIcon, CheckIcon, SeatIcon } from "@/components/icons";

export function generateStaticParams() {
  return fleet.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/fleet/[slug]">) {
  const v = getVehicle((await params).slug);
  if (!v) return {};
  return pageMetadata({
    title: v.seoTitle,
    description: v.seoDescription,
    path: `/fleet/${v.slug}`,
    image: v.image,
    keywords: [`${v.shortName.toLowerCase()} on rent lonavala`, `${v.seats} seater lonavala`, `${v.type.toLowerCase()} hire lonavala`],
  });
}

export default async function VehiclePage({ params }: PageProps<"/fleet/[slug]">) {
  const v = getVehicle((await params).slug);
  if (!v) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Fleet", path: "/fleet" },
    { name: v.name, path: `/fleet/${v.slug}` },
  ];
  const vfaqs = [
    {
      q: `How many people fit in the ${v.name}?`,
      a: `The ${v.name} seats ${v.seats} passengers plus the driver, with room for about ${v.bags} medium bags.`,
    },
    {
      q: `Can I book the ${v.shortName} for a Mumbai or Pune airport transfer?`,
      a: `Yes. The ${v.shortName} is available for one-way and round-trip transfers to Mumbai Airport, Pune Airport and anywhere in Mumbai, Thane, Navi Mumbai and Pune.`,
    },
    tollsFaq,
  ];
  const interior = galleryFor(v.slug);
  const others = fleet.filter((o) => o.slug !== v.slug && Math.abs(o.seats - v.seats) <= 14).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({ name: v.seoTitle, description: v.seoDescription, path: `/fleet/${v.slug}`, image: v.image, serviceType: "Vehicle hire with driver" }),
          faqJsonLd(vfaqs),
        ]}
      />
      <section className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-ink-soft"><Breadcrumbs items={crumbs} /></div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy-700">{v.type} · {v.seats} seats</p>
              <h1 className="mt-3 text-5xl font-bold tracking-tight text-balance text-ink sm:text-6xl">{v.name}</h1>
              <p className="mt-4 text-2xl font-medium text-ink-soft">{v.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <WhatsAppButton size="lg" source="vehicle_hero" message={tripMessage({ vehicle: v.name })}>Get a quote</WhatsAppButton>
              <CallButton size="lg" source="vehicle_hero">Call</CallButton>
            </div>
          </div>
          <div className="reveal relative mt-10 aspect-[16/9] overflow-hidden rounded-[36px] bg-mist">
            <VehicleVisual v={v} sizes="(min-width:1280px) 1216px, 100vw" preload />
          </div>
          {interior && (
            <figure className="reveal mt-6 grid grid-cols-1 items-center gap-6 rounded-[32px] bg-mist p-4 sm:grid-cols-[1.4fr_1fr] sm:p-5">
              <div className="relative overflow-hidden rounded-[24px]" style={{ aspectRatio: `${interior.width} / ${interior.height}` }}>
                <Image src={interior.src} alt={interior.alt} fill sizes="(min-width:640px) 55vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="px-2 pb-2 sm:px-0">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-700">Inside the {v.shortName}</p>
                <p className="mt-2 text-xl font-bold tracking-tight text-ink">{interior.caption}</p>
                {interior.representative && <p className="mt-2 text-sm text-ink-soft">Representative cabin photo of the model.</p>}
              </figcaption>
            </figure>
          )}
          {v.representative && (
            <p className="mt-3 text-sm text-ink-soft">
              Photo shows the model. Your ride will be one of our own white, yellow-plate {v.shortName}s.
            </p>
          )}
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading title={`Why the ${v.shortName}`} lead={v.description} />
            <div className="reveal mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Spec label="Seats" value={String(v.seats)} icon={<SeatIcon className="size-5" />} />
              <Spec label="Bags" value={String(v.bags)} icon={<BagIcon className="size-5" />} />
              <Spec label="Plate" value="Yellow" />
              <Spec label="Colour" value="White" />
            </div>
            <div className="reveal mt-10 grid gap-8 sm:grid-cols-2">
              <List title="Features" items={v.features} />
              <List title="Ideal for" items={v.idealFor} />
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <TripPlanner context={`${v.name} booking`} />
          </div>
        </div>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title={`${v.shortName} questions`} />
          <Faq items={vfaqs} />
        </div>
      </Section>

      {others.length > 0 && (
        <Section>
          <SectionHeading title="You might also consider" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => <VehicleCard key={o.slug} v={o} />)}
          </div>
        </Section>
      )}
      <CtaBand message={tripMessage({ vehicle: v.name })} source="vehicle_cta" />
    </>
  );
}

function Spec({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-mist p-5">
      <div className="flex items-center gap-1.5 text-3xl font-bold tracking-tight text-ink">{icon}{value}</div>
      <div className="mt-1 text-sm text-ink-soft">{label}</div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-soft">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-3 text-lg text-ink">
            <CheckIcon className="size-5 shrink-0 text-whatsapp" />{i}
          </li>
        ))}
      </ul>
    </div>
  );
}
