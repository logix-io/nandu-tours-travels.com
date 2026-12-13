import { fleet } from "@/data/fleet";
import { site } from "@/data/site";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppButton } from "@/components/ContactButtons";
import { Breadcrumbs, Section, SectionHeading, VehicleCard } from "@/components/ui";
import { VehicleArt } from "@/components/VehicleArt";

const title = "Bus & Tempo Traveller Hire in Lonavala for Groups, Weddings & Offsites";
const description =
  "Hire a 12 seater Tata Winger or 20, 32 or 42 seater bus in Lonavala for corporate offsites, weddings, school trips and pilgrimages. Mumbai & Pune pickups. Group quote on WhatsApp.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/group-bus-hire",
  keywords: ["bus hire lonavala", "tempo traveller lonavala", "wedding bus lonavala", "corporate bus mumbai to lonavala", "32 seater bus pune"],
});

const groupMsg = `Hi ${site.shortName}, I need group transport.\n• Occasion: \n• Headcount: \n• Date(s): \n• Pickup → Venue: \nPlease share options & fare.`;

const useCases = [
  { t: "Corporate offsites", d: "Airport and office pickups from Mumbai & Pune to Lonavala resorts, plus local activity transfers. One point of contact for the whole schedule." },
  { t: "Weddings", d: "Guest shuttles between hotels, venue and station, timed to the function schedule. Coordinators get the driver's number in advance." },
  { t: "School & college trips", d: "Imagica, Karla Caves, forts and more, with experienced coach drivers and safe, steady driving on the ghats." },
  { t: "Pilgrimages", d: "Shirdi, Ashtavinayak, Pandharpur, Ekvira Devi. Multi-day trips with a driver who knows the halts." },
];

const gfaqs = [
  { q: "How early should we book a bus for a wedding or offsite?", a: "As early as you can, especially for weekends and the wedding season (Nov–Feb). Two to three weeks ahead is ideal. We can often help at shorter notice too." },
  { q: "Can you handle multiple vehicles and pickup points?", a: "Yes. Share your headcount and pickup points and we'll combine Wingers and coaches so everyone arrives together." },
  { q: "Are the buses air-conditioned with push-back seats?", a: "Yes. Our Wingers and coaches have AC and push-back seats, with luggage space for overnight trips." },
];

export default function GroupPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Groups & events", path: "/group-bus-hire" }];
  const big = fleet.filter((v) => v.category !== "car");
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), serviceJsonLd({ name: title, description, path: "/group-bus-hire", serviceType: "Bus charter" }), faqJsonLd(gfaqs)]} />
      <section className="overflow-hidden bg-navy-950 pt-28 text-white sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-white/70"><Breadcrumbs items={crumbs} /></div>
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Groups & events</p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-6xl">Bus hire in Lonavala for groups.</h1>
              <p className="mt-5 text-xl leading-relaxed text-white/75">
                12 seater Wingers and 20, 32 and 42 seater coaches for weddings, offsites and school trips.
              </p>
              <div className="mt-8"><WhatsAppButton size="lg" source="groups_hero" message={groupMsg}>Get a group quote</WhatsAppButton></div>
            </div>
            <div className="relative">
              <div className="absolute -inset-10 rounded-full bg-gold-500/15 blur-[90px]" />
              <VehicleArt art="coach" label="White 42 seater Nandu coach" className="relative w-full" />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="What we do" title="Built for big days." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {useCases.map((u) => (
            <div key={u.t} className="reveal rounded-[28px] bg-white p-8 ring-1 ring-black/5">
              <h2 className="text-2xl font-bold tracking-tight text-ink">{u.t}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{u.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-mist">
        <SectionHeading title="Group vehicles" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {big.map((v) => <VehicleCard key={v.slug} v={v} />)}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Planning a group trip" />
          <Faq items={gfaqs} />
        </div>
      </Section>
      <CtaBand title="Tell us the headcount. We'll handle the rest." message={groupMsg} source="groups_cta" />
    </>
  );
}
