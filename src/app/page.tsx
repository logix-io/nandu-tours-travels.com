import Image from "next/image";
import Link from "next/link";
import { fleet } from "@/data/fleet";
import { tours } from "@/data/tours";
import { routes } from "@/data/routes";
import { faqs, promises, reviews, services } from "@/data/content";
import { site } from "@/data/site";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { TripPlanner } from "@/components/TripPlanner";
import { FleetExplorer } from "@/components/FleetExplorer";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { AppCabBanner } from "@/components/AppCabBanner";
import { Gallery } from "@/components/Gallery";
import { VehicleArt } from "@/components/VehicleArt";
import { WhatsAppButton } from "@/components/ContactButtons";
import { Section, SectionHeading, TourCard } from "@/components/ui";
import {
  ArrowRightIcon, BusIcon, CameraIcon, CarIcon, MountainIcon, PlaneIcon, ShieldIcon, SparkleIcon, StarIcon,
} from "@/components/icons";

const serviceIcons = { sightseeing: CameraIcon, airport: PlaneIcon, outstation: CarIcon, groups: BusIcon };
const promiseIcons = [MountainIcon, SparkleIcon, ShieldIcon];
const homeFaqs = faqs.slice(0, 5);

export default function Home() {
  const popular = routes.filter((r) => r.popular);
  const groupVehicles = fleet.filter((v) => v.category !== "car");
  const reviewLink = site.googleReviewUrl || site.googleBusinessUrl;

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* ── Hero: one promise, one action ─────────────────── */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-950 lg:min-h-[94svh]">
        <div className="hero-zoom absolute inset-0 -z-10">
          <Image
            src="/images/places/pawna-view-from-lohagad.webp"
            alt="Green Sahyadri hills and Pawna Lake seen from Lohagad Fort near Lonavala"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/60 via-navy-950/25 to-navy-950/90" />

        <div className="hero-fade mx-auto w-full max-w-7xl px-5 pt-32 pb-12 sm:pb-16 lg:px-8">
          <p className="font-script text-2xl text-gold-400 sm:text-3xl">{site.tagline}</p>
          <h1 className="mt-3 max-w-4xl text-[2.75rem] leading-[1.02] font-bold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
            Your trusted taxi service in Lonavala.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85 sm:text-xl">
            Sightseeing, airport transfers and outstation trips with local drivers. Cars to 42-seat coaches.
          </p>
          <div id="plan" className="mt-10 scroll-mt-28">
            <TripPlanner variant="bar" />
          </div>
        </div>
      </section>

      <AppCabBanner source="home_appcab" />

      {/* ── Services ──────────────────────────────────────── */}
      <Section>
        <SectionHeading eyebrow="Services" title="Taxi, tours and transfers from Lonavala." />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = serviceIcons[s.key];
            return (
              <li key={s.key} className="reveal">
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-[24px] bg-white p-5 ring-1 sm:rounded-[28px] sm:p-7 ring-black/5 transition duration-500 ease-apple hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgb(11_26_69/0.3)]"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-navy-900 text-white ring-4 ring-gold-400/80 sm:size-14">
                    <Icon className="size-5 sm:size-6" />
                  </span>
                  <h3 className="mt-5 font-bold tracking-tight text-ink sm:mt-6 sm:text-xl">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft sm:mt-2 sm:text-base">{s.body}</p>
                  <ArrowRightIcon className="mt-6 hidden size-5 sm:block text-navy-800 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ── Fleet ─────────────────────────────────────────── */}
      <Section id="fleet" className="bg-mist">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our fleet"
            title="Cars, vans and coaches. 1 to 42 seats."
            lead="All white, all clean, all yellow-plate commercial. Slide to your group size."
          />
          <Link href="/fleet" className="reveal inline-flex items-center gap-1.5 font-semibold text-navy-800 hover:text-navy-700">
            Compare the fleet <ArrowRightIcon className="size-5" />
          </Link>
        </div>
        <div className="mt-12">
          <FleetExplorer />
        </div>
      </Section>

      {/* ── Step inside ───────────────────────────────────── */}
      <Section>
        <SectionHeading eyebrow="Step inside" title="Clean, cool cabins. Every trip." />
        <div className="mt-10">
          <Gallery />
        </div>
      </Section>

      {/* ── Tours ─────────────────────────────────────────── */}
      <section className="overflow-hidden bg-navy-950 py-16 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 lg:px-8">
          <SectionHeading dark eyebrow="Lonavala sightseeing" title="Day trips worth the drive." />
          <div className="reveal flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/lonavala-places-to-visit" className="inline-flex items-center gap-1.5 font-semibold text-white/80 hover:text-white">
              Places to visit in Lonavala <ArrowRightIcon className="size-5" />
            </Link>
            <Link href="/tours" className="inline-flex items-center gap-1.5 font-semibold text-gold-400 hover:text-gold-500">
              All tours <ArrowRightIcon className="size-5" />
            </Link>
          </div>
        </div>
        <div className="rail mt-12 flex gap-5 overflow-x-auto px-5 pb-4 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {tours.map((t) => <TourCard key={t.slug} t={t} />)}
        </div>
      </section>

      {/* ── Why Nandu ─────────────────────────────────────── */}
      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <figure className="reveal">
            <div className="relative aspect-[810/379] overflow-hidden rounded-[32px] bg-mist">
              <Image
                src="/brand/nandu-cab.webp"
                alt="A white Nandu Tours and Travels taxi with a yellow taxi sign on a Lonavala ghat road"
                fill
                sizes="(min-width:1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-ink-soft">Look for the white cab with the Nandu mark.</figcaption>
          </figure>
          <div>
            <SectionHeading eyebrow="Why Nandu" title="Local roots. Professional rides." />
            <ul className="mt-8 space-y-6">
              {promises.map((p, i) => {
                const Icon = promiseIcons[i];
                return (
                  <li key={p.title} className="reveal flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold-100 text-navy-900">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-ink">{p.title}</h3>
                      <p className="mt-1 text-ink-soft">{p.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            {reviews.length === 0 && reviewLink && (
              <a href={reviewLink} target="_blank" rel="noopener" className="reveal mt-8 inline-flex items-center gap-2 font-semibold text-navy-800 hover:underline">
                <StarIcon className="size-5 text-gold-500" /> Rode with us? Review us on Google
              </a>
            )}
          </div>
        </div>
      </Section>

      {reviews.length > 0 && (
        <Section className="bg-mist">
          <Reviews />
        </Section>
      )}

      {/* ── Popular routes ────────────────────────────────── */}
      <Section className="bg-mist">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Taxi routes"
              title="Popular taxi routes from Lonavala."
              lead="One way or round trip, day or night."
            />
            <Link href="/taxi" className="reveal mt-6 inline-flex items-center gap-1.5 font-semibold text-navy-800 hover:text-navy-700">
              All routes <ArrowRightIcon className="size-5" />
            </Link>
          </div>
          <ul className="reveal divide-y divide-black/5 overflow-hidden rounded-[28px] bg-white ring-1 ring-black/5">
            {popular.map((r) => (
              <li key={r.slug}>
                <Link href={`/taxi/${r.slug}`} className="group flex items-center justify-between gap-4 px-6 py-5 transition hover:bg-paper">
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{r.from} to {r.to} taxi</span>
                    <span className="block text-sm text-ink-soft">~{r.distanceKm} km · {r.time}</span>
                  </span>
                  <ArrowRightIcon className="size-5 shrink-0 text-navy-800 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── Groups ────────────────────────────────────────── */}
      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Group travel"
              title="Weddings, offsites and school trips."
              lead="Wingers and coaches from 12 to 42 seats, between Mumbai, Pune and Lonavala resorts."
            />
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <WhatsAppButton source="home_groups" message={`Hi ${site.shortName}, I need a bus/van for a group. Headcount: __, Date: __, Route: __`}>
                Group quote
              </WhatsAppButton>
              <Link
                href="/group-bus-hire"
                className="inline-flex h-11 items-center gap-1.5 rounded-full px-5 font-semibold text-navy-900 ring-1 ring-navy-900/15 transition hover:bg-mist"
              >
                Bus hire in Lonavala <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
          <ul className="reveal grid grid-cols-2 gap-3">
            {groupVehicles.map((v) => (
              <li key={v.slug}>
                <Link href={`/fleet/${v.slug}`} className="group block rounded-[24px] bg-mist p-4 transition duration-500 ease-apple hover:bg-gold-100">
                  <VehicleArt art={v.art ?? "coach"} label={v.imageAlt} className="w-full transition-transform duration-500 group-hover:-translate-y-0.5" />
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {v.seats} seats <span className="font-normal text-ink-soft">· {v.shortName}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <Section className="bg-mist">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Questions, answered." />
          <div className="reveal">
            <Faq items={homeFaqs} />
          </div>
        </div>
      </Section>

      <div className="pt-3 sm:pt-5">
        <CtaBand />
      </div>
    </>
  );
}
