import { fleet } from "@/data/fleet";
import { Gallery } from "@/components/Gallery";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, Section, SectionHeading, VehicleCard } from "@/components/ui";

export const metadata = pageMetadata({
  title: "Our Fleet: Cars, Tempo Travellers & Buses on Rent in Lonavala",
  description:
    "Innova Crysta, Ertiga, Swift Dzire, Celerio, 12 seater Tata Winger and 20, 32 & 42 seater buses on rent with driver in Lonavala. All white, yellow-plate commercial vehicles.",
  path: "/fleet",
  image: "/images/fleet/toyota-innova-crysta.webp",
});


export default function FleetPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Fleet", path: "/fleet" }];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 text-ink-soft lg:px-8"><Breadcrumbs items={crumbs} /></div>
      </div>
      <Section className="!pt-10">
        <SectionHeading
          as="h1"
          eyebrow="Our fleet"
          title="Cars, vans and buses on rent in Lonavala."
          lead="White, yellow-plate commercial vehicles with local drivers. 4 to 42 seats."
        />
        {[
          { title: "Cars", items: fleet.filter((v) => v.category === "car") },
          { title: "Vans & buses", items: fleet.filter((v) => v.category !== "car") },
        ].map((g) => (
          <div key={g.title} className="mt-14">
            <h2 className="reveal text-2xl font-bold tracking-tight text-ink">{g.title}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((v) => <VehicleCard key={v.slug} v={v} />)}
            </div>
          </div>
        ))}
      </Section>
      <Section className="bg-mist">
        <SectionHeading eyebrow="Step inside" title="Clean, cool cabins." />
        <div className="mt-10"><Gallery /></div>
      </Section>
      <Section>
        <SectionHeading title="Side by side." />
        <div className="reveal mt-10 overflow-x-auto rounded-[28px] bg-white ring-1 ring-black/5">
          <table className="w-full min-w-[640px] text-left">
            <thead className="text-sm text-ink-soft">
              <tr className="border-b border-black/5">
                <th scope="col" className="p-5 font-medium">Vehicle</th>
                <th scope="col" className="p-5 font-medium">Seats</th>
                <th scope="col" className="p-5 font-medium">Bags</th>
                <th scope="col" className="p-5 font-medium">Best for</th>
              </tr>
            </thead>
            <tbody>
              {fleet.map((v) => (
                <tr key={v.slug} className="border-b border-black/5 last:border-0">
                  <th scope="row" className="p-5 font-semibold text-ink">{v.name}</th>
                  <td className="p-5 tabular-nums">{v.seats}</td>
                  <td className="p-5 tabular-nums">{v.bags}</td>
                  <td className="p-5 text-ink-soft">{v.idealFor.slice(0, 3).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <CtaBand title="Not sure which one?" lead="Tell us your group size and plans. We'll suggest the right vehicle and send a clear fare." source="fleet_cta" />
    </>
  );
}
