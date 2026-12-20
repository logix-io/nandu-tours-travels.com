import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/contact";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Breadcrumbs, Section, SectionHeading } from "@/components/ui";
import { ArrowRightIcon } from "@/components/icons";

// Lonavala tourism guide: targets "places to visit in Lonavala", "Lonavala tourism", "Lonavala sightseeing".
// Facts here are general, well-known ones. Photos are credited on /image-credits.
const PATH = "/lonavala-places-to-visit";

export const metadata = pageMetadata({
  title: "Places to Visit in Lonavala & Khandala: Local Guide",
  description:
    "A local's guide to Lonavala tourism: Tiger Point, Lion's Point, Bhushi Dam, Karla Caves, Lohagad Fort, Pawna Lake and more. Best time to visit, how to reach and how to get around by cab.",
  path: PATH,
  image: "/images/places/tiger-point-lonavala.webp",
  keywords: [
    "places to visit in lonavala", "lonavala tourism", "lonavala tourist places", "lonavala sightseeing",
    "khandala tourist places", "lonavla places to visit", "things to do in lonavala",
  ],
});

type Place = { name: string; text: string; tour: string; image?: string; alt?: string };
const groups: { title: string; lead: string; places: Place[] }[] = [
  {
    title: "Viewpoints",
    lead: "The ghats drop steeply into the Konkan valley here, which is why Lonavala's viewpoints are so dramatic.",
    places: [
      {
        name: "Tiger Point (Tiger's Leap)",
        text: "A cliff edge with a sheer drop into the valley. In the monsoon, waterfalls pour off the plateau right beside the road. Go early: it's the busiest stop in town.",
        tour: "/tours/lonavala-khandala-sightseeing-tour",
        image: "/images/places/tiger-point-lonavala.webp",
        alt: "Green valley seen from Tiger Point, Lonavala",
      },
      {
        name: "Lion's Point",
        text: "Wide views over the ghats and valley, and the best sunset spot near Lonavala. Clouds often roll in below you during the rains.",
        tour: "/tours/lonavala-khandala-sightseeing-tour",
        image: "/images/places/lions-point-sunset.webp",
        alt: "Sunset over the hills at Lion's Point, Lonavala",
      },
      {
        name: "Rajmachi Point, Khandala",
        text: "Looks across to the twin Rajmachi forts and the old railway line winding through the ghat.",
        tour: "/tours/lonavala-monsoon-waterfalls-tour",
        image: "/images/places/rajmachi-fort.webp",
        alt: "Rajmachi Fort seen from the Khandala ghat",
      },
    ],
  },
  {
    title: "Waterfalls, dams and lakes",
    lead: "From June to September the whole region turns green and every hillside runs with water.",
    places: [
      {
        name: "Bhushi Dam",
        text: "Lonavala's most famous monsoon sight: water overflows down a wide flight of steps and visitors sit right in it. Very crowded on rainy weekends.",
        tour: "/tours/lonavala-monsoon-waterfalls-tour",
        image: "/images/places/bhushi-dam.webp",
        alt: "Water overflowing the steps of Bhushi Dam, Lonavala",
      },
      {
        name: "Kune Falls",
        text: "One of India's tallest waterfalls, seen from the Khandala ghat. At its best in the peak monsoon.",
        tour: "/tours/lonavala-monsoon-waterfalls-tour",
        image: "/images/places/lonavala-waterfall.webp",
        alt: "Monsoon waterfall near Lonavala",
      },
      {
        name: "Pawna Lake",
        text: "A big reservoir about an hour from Lonavala, lined with lakeside campsites and framed by Tikona and Tung forts.",
        tour: "/tours/pawna-lake-camping-transfer",
        image: "/images/places/pawna-lake.webp",
        alt: "Pawna Lake surrounded by hills",
      },
      {
        name: "Lonavala Lake and Ryewood Park",
        text: "Easy, shady stops in town, good with children or for a slow evening.",
        tour: "/tours/lonavala-khandala-sightseeing-tour",
      },
    ],
  },
  {
    title: "Caves and forts",
    lead: "Lonavala sits on an ancient trade route, so history is never far away.",
    places: [
      {
        name: "Karla Caves",
        text: "A Buddhist rock-cut prayer hall around 2,000 years old, with the Ekvira Devi temple at the top of the steps.",
        tour: "/tours/lohagad-visapur-karla-caves-tour",
        image: "/images/places/karla-caves.webp",
        alt: "Carved entrance of the Karla Caves chaitya near Lonavala",
      },
      {
        name: "Bhaja Caves",
        text: "Older and quieter than Karla, with a lovely view across the valley.",
        tour: "/tours/lohagad-visapur-karla-caves-tour",
      },
      {
        name: "Lohagad and Visapur forts",
        text: "Twin hill forts and a favourite monsoon trek. Lohagad is known for its long 'Vinchu Kata' (scorpion's tail) ridge.",
        tour: "/tours/lohagad-visapur-karla-caves-tour",
        image: "/images/places/lohagad-fort.webp",
        alt: "Stone walls of Lohagad Fort near Lonavala",
      },
    ],
  },
  {
    title: "Temples and day trips",
    lead: "Have an extra day? These are easy drives from Lonavala.",
    places: [
      {
        name: "Narayani Dham Temple",
        text: "A white marble temple, beautifully lit in the evening.",
        tour: "/tours/lonavala-khandala-sightseeing-tour",
      },
      {
        name: "Matheran",
        text: "A car-free hill station. Cars stop at Dasturi Naka; from there you walk, ride a horse or take a hand-rickshaw.",
        tour: "/tours/matheran-day-trip-from-lonavala",
        image: "/images/places/matheran.webp",
        alt: "Clouds over the forested hills of Matheran",
      },
    ],
  },
];

const guideFaqs = [
  {
    q: "What are the best places to visit in Lonavala?",
    a: "Tiger Point, Lion's Point, Bhushi Dam, Karla and Bhaja Caves, Lohagad Fort, Rajmachi Point in Khandala and Pawna Lake. Most of them fit into one full-day sightseeing drive.",
  },
  {
    q: "What is the best time to visit Lonavala?",
    a: "June to September for waterfalls, mist and green hills. October to February for cool, clear weather and easy treks. March to May is warmer and quieter.",
  },
  {
    q: "How many days do I need in Lonavala?",
    a: "One full day covers the main viewpoints, Bhushi Dam and the caves. Two days lets you add a fort trek, Pawna Lake or a sunset at Lion's Point.",
  },
  {
    q: "How do I get around Lonavala without Ola or Uber?",
    a: "Book a local cab. App cabs and taxis from outside can't pick up inside Lonavala, so a local driver for the day is the easiest way to see the sights.",
  },
  {
    q: "How far is Lonavala from Mumbai and Pune?",
    a: "About 100 km from Mumbai (2 to 3 hours) and about 66 km from Pune (around 1.5 hours) by road. Lonavala station is on the Mumbai–Pune railway line.",
  },
];

export default function PlacesToVisitPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Tours", path: "/tours" },
    { name: "Places to visit in Lonavala", path: PATH },
  ];
  const all = groups.flatMap((g) => g.places);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Places to visit in Lonavala and Khandala",
    itemListElement: all.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "TouristAttraction",
        name: p.name,
        description: p.text,
        ...(p.image && { image: absoluteUrl(p.image) }),
        address: { "@type": "PostalAddress", addressRegion: "Maharashtra", addressCountry: "IN" },
      },
    })),
  };
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemList} />
      <JsonLd data={faqJsonLd(guideFaqs)} />
      <div className="pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 text-ink-soft lg:px-8"><Breadcrumbs items={crumbs} /></div>
      </div>
      <Section className="!pt-10">
        <SectionHeading
          as="h1"
          eyebrow="Lonavala tourism guide"
          title="Places to visit in Lonavala and Khandala."
          lead="A local driver's guide to the best tourist places in Lonavala (also spelt Lonavla): viewpoints, waterfalls, caves and forts, plus when to go and how to get around."
        />
        <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft">
          <p>
            Lonavala and its twin town Khandala sit high in the Sahyadri hills, between Mumbai and Pune. People come for the misty
            monsoon, the ghat views and the famous Lonavala chikki, and most of the sights are a short drive apart.
          </p>
          <p>
            There&apos;s no Ola or Uber pickup inside the town, so the easiest way to see everything is a{" "}
            <Link href="/tours/lonavala-khandala-sightseeing-tour" className="font-semibold text-navy-800 underline-offset-2 hover:underline">
              full-day sightseeing cab
            </Link>{" "}
            with a driver who knows when each spot is least crowded.
          </p>
        </div>
      </Section>

      {groups.map((g) => (
        <Section key={g.title} className="!pt-0">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{g.title}</h2>
          <p className="mt-3 max-w-3xl text-lg text-ink-soft">{g.lead}</p>
          <div className="mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
            {g.places.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-[28px] bg-white ring-1 ring-black/5">
                {p.image && (
                  <div className="relative aspect-[16/9]">
                    <Image src={p.image} alt={p.alt ?? p.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="p-7">
                  <h3 className="text-xl font-bold tracking-tight text-ink">{p.name}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
                  <Link href={p.tour} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:underline">
                    Visit on a tour <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Section>
      ))}

      <Section className="!pt-0">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Best time to visit</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              <strong className="text-ink">June to September</strong> is peak season: waterfalls, mist and green hills, and heavy
              weekend traffic. <strong className="text-ink">October to February</strong> is cool and clear, good for treks.{" "}
              <strong className="text-ink">March to May</strong> is warmer and quieter.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">How to reach Lonavala</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              By road it&apos;s about 100 km from Mumbai and 66 km from Pune on the Mumbai–Pune Expressway. Trains between Mumbai and
              Pune stop at Lonavala station. We run{" "}
              <Link href="/taxi/mumbai-to-lonavala-taxi" className="font-semibold text-navy-800 hover:underline">Mumbai to Lonavala</Link> and{" "}
              <Link href="/taxi/pune-to-lonavala-taxi" className="font-semibold text-navy-800 hover:underline">Pune to Lonavala</Link> cabs.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Getting around</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              App cabs and outside taxis{" "}
              <Link href="/ola-uber-lonavala" className="font-semibold text-navy-800 hover:underline">can&apos;t pick up in Lonavala</Link>.
              Book a local <Link href="/taxi" className="font-semibold text-navy-800 hover:underline">taxi</Link> for the day, or a{" "}
              <Link href="/group-bus-hire" className="font-semibold text-navy-800 hover:underline">bus</Link> for a big group.
            </p>
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHeading title="Lonavala travel questions." />
        <div className="mt-8"><Faq items={guideFaqs} /></div>
      </Section>

      <CtaBand
        title="See it all in one day."
        lead="Tell us your hotel and dates. We'll plan the route, pick you up and handle the driving."
        source="places_guide_cta"
      />
    </>
  );
}
