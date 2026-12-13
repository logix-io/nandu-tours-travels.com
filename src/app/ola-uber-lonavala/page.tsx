import Image from "next/image";
import { appCabNotice } from "@/data/content";
import { routes } from "@/data/routes";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { TripPlanner } from "@/components/TripPlanner";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, RouteCard, Section, SectionHeading } from "@/components/ui";

const path = "/ola-uber-lonavala";

export const metadata = pageMetadata({
  title: "Ola & Uber in Lonavala? Book a Local Taxi Instead",
  description:
    "Ola, Uber and outside cabs can't pick up passengers in Lonavala. Book a local, permitted taxi with Nandu Tours: sightseeing, Mumbai & Pune airport drops and return trips. WhatsApp for a fare.",
  path,
  image: "/brand/nandu-cab.webp",
  keywords: ["uber in lonavala", "ola in lonavala", "uber lonavala to mumbai", "ola cab lonavala", "app cab ban lonavala", "local taxi lonavala"],
});

const steps = [
  { t: "Message us", d: "Send pickup, drop, date and how many people on WhatsApp, or call." },
  { t: "Get a clear fare", d: "We reply with the right vehicle, what's included and a fixed quote before you travel." },
  { t: "Ride with a local", d: "A white, yellow-plate cab with a Lonavala driver picks you up on time." },
];

const pageFaqs = [
  {
    q: "Why can't I book Ola or Uber in Lonavala?",
    a: "Local taxi rules in Lonavala stop app-based cabs and taxis from outside the town from picking up passengers inside Lonavala limits. App cabs may still drop you here, but booking one back usually fails or finds no car.",
  },
  {
    q: "How do I get from Lonavala to Mumbai or Pune without Uber?",
    a: "Pre-book a local taxi. We run Lonavala to Mumbai, Mumbai Airport, Pune and Pune Airport every day, one way or round trip, in sedans, SUVs, vans and coaches.",
  },
  {
    q: "Can I pre-book my return when I arrive by app cab?",
    a: "Yes, and it's the smart move. Message us your hotel, date and time, and we'll confirm the car before you check in.",
  },
];

export default function AppCabPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Ola & Uber in Lonavala", path },
  ];
  const fromLonavala = routes.filter((r) => r.from === "Lonavala" && r.popular);

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), faqJsonLd(pageFaqs)]} />
      <section className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-ink-soft"><Breadcrumbs items={crumbs} /></div>
          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="inline-flex rounded-full bg-gold-100 px-4 py-1.5 text-sm font-semibold text-navy-900">Good to know before you travel</p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance text-ink sm:text-6xl">
                Ola and Uber can&apos;t pick you up in Lonavala.
              </h1>
              <p className="mt-5 text-xl leading-relaxed text-ink-soft">
                Neither can taxis from outside the town. Book a local, permitted cab instead, and keep your trip on time.
              </p>
              <div className="reveal relative mt-8 aspect-[810/379] overflow-hidden rounded-[32px] bg-mist">
                <Image
                  src="/brand/nandu-cab.webp"
                  alt="A white Nandu Tours local taxi in Lonavala, available where Ola and Uber can't pick up"
                  fill
                  preload
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <TripPlanner tripType="Local taxi (no app cabs in Lonavala)" />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="How it works" title="Three steps to a confirmed cab." />
        <ol className="mt-10 grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="reveal rounded-[28px] bg-white p-7 ring-1 ring-black/5">
              <span className="grid size-10 place-items-center rounded-full bg-navy-900 font-bold text-gold-400">{i + 1}</span>
              <h2 className="mt-5 text-xl font-bold tracking-tight text-ink">{s.t}</h2>
              <p className="mt-2 text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-mist">
        <SectionHeading title="Popular rides out of Lonavala" />
        <div className="mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {fromLonavala.map((r) => <RouteCard key={r.slug} r={r} />)}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="App cabs in Lonavala" />
          <div>
            <Faq items={pageFaqs} />
            <div className="mt-8 text-sm text-ink-soft">
              <p className="font-semibold text-ink">In the news</p>
              <ul className="mt-2 space-y-1.5">
                {appCabNotice.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-2 hover:text-ink">{s.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
      <CtaBand title="No app? No problem." source="appcab_cta" />
    </>
  );
}
