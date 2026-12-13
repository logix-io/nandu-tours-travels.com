import { routes } from "@/data/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { AppCabBanner } from "@/components/AppCabBanner";
import { CtaBand } from "@/components/CtaBand";
import { TripPlanner } from "@/components/TripPlanner";
import { Breadcrumbs, RouteCard, Section, SectionHeading } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Lonavala Taxi Service: Airport, Mumbai, Pune & Outstation Cabs",
  description:
    "One-way and round-trip taxis from Lonavala to Mumbai Airport, Pune Airport, Mumbai, Pune, Mahabaleshwar, Shirdi, Alibag and more. Sedan, SUV, van or bus. Book on WhatsApp.",
  path: "/taxi",
  image: "/images/places/mumbai-pune-expressway.webp",
});

export default function TaxiIndex() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Taxi routes", path: "/taxi" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 text-ink-soft lg:px-8"><Breadcrumbs items={crumbs} /></div>
      </div>
      <Section className="!pt-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Taxi"
              title="Taxi service in Lonavala."
              lead="Airport transfers, city drops and outstation trips. One way or round trip, day or night."
            />
            <div className="mt-8"><AppCabBanner variant="card" source="taxi_index_appcab" /></div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {routes.map((r) => <RouteCard key={r.slug} r={r} />)}
            </div>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <TripPlanner tripType="Taxi" />
          </div>
        </div>
      </Section>
      <CtaBand source="taxi_index_cta" />
    </>
  );
}
