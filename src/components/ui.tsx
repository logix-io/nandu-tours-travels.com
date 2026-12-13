import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Vehicle } from "@/data/fleet";
import type { Tour } from "@/data/tours";
import type { Route } from "@/data/routes";
import { VehicleArt } from "./VehicleArt";
import { ArrowRightIcon, BagIcon, ClockIcon, RouteIcon, SeatIcon } from "./icons";

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "navy" }) {
  return (
    <p className={`text-[0.8rem] font-semibold uppercase tracking-[0.18em] ${tone === "gold" ? "text-gold-400" : "text-navy-700"}`}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  dark = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  /** Use "h1" when this heading is the page title. */
  as?: "h1" | "h2";
}) {
  return (
    <div className={`reveal max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow tone={dark ? "gold" : "navy"}>{eyebrow}</Eyebrow>}
      <Tag className={`mt-3 font-bold tracking-tight text-balance ${Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl"} ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </Tag>
      {lead && <p className={`mt-4 max-w-2xl text-lg leading-relaxed text-pretty ${dark ? "text-white/70" : "text-ink-soft"}`}>{lead}</p>}
    </div>
  );
}

export function VehicleVisual({ v, sizes, preload = false, className = "" }: { v: Vehicle; sizes: string; preload?: boolean; className?: string }) {
  if (v.image) {
    return (
      <Image src={v.image} alt={v.imageAlt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-mist to-[#e8ebf2]">
      <VehicleArt art={v.art ?? "coach"} label={v.imageAlt} className="w-[92%]" />
    </div>
  );
}

export function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <Link
      href={`/fleet/${v.slug}`}
      className="group reveal flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_2px_24px_-8px_rgb(0_0_0/0.12)] ring-1 ring-black/5 transition duration-500 ease-apple hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgb(11_26_69/0.3)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <VehicleVisual v={v} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="transition-transform duration-700 ease-apple group-hover:scale-[1.04]" />
        <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-navy-900 backdrop-blur">
          {v.type}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tight text-ink">{v.name}</h3>
        <p className="mt-1 text-ink-soft">{v.tagline}</p>
        <div className="mt-5 flex items-center gap-5 text-sm font-medium text-ink">
          <span className="flex items-center gap-1.5"><SeatIcon className="size-4 text-navy-700" />{v.seats} seats</span>
          <span className="flex items-center gap-1.5"><BagIcon className="size-4 text-navy-700" />{v.bags} bags</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-sm font-semibold text-navy-800">
            {v.ratePerKm ? `From ₹${v.ratePerKm}/km` : "Instant quote"}
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-mist text-navy-900 transition group-hover:bg-gold-500">
            <ArrowRightIcon className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TourCard({ t, priority = false }: { t: Tour; priority?: boolean }) {
  return (
    <Link
      href={`/tours/${t.slug}`}
      className="group relative flex aspect-[4/5] w-[78vw] max-w-[380px] shrink-0 flex-col justify-end overflow-hidden rounded-[28px] bg-navy-900 text-white sm:w-[340px]"
    >
      <Image
        src={t.image}
        alt={t.imageAlt}
        fill
        sizes="380px"
        preload={priority}
        className="object-cover transition-transform duration-[1.2s] ease-apple group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-transparent" />
      <div className="relative p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{t.kicker}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight">{t.title}</h3>
        <div className="mt-3 flex items-center gap-4 text-sm text-white/80">
          <span className="flex items-center gap-1.5"><ClockIcon className="size-4" />{t.duration}</span>
          <span className="flex items-center gap-1.5"><RouteIcon className="size-4" />{t.distance}</span>
        </div>
      </div>
    </Link>
  );
}

export function RouteCard({ r }: { r: Route }) {
  return (
    <Link
      href={`/taxi/${r.slug}`}
      className="group reveal flex items-center justify-between gap-4 rounded-3xl bg-white p-5 ring-1 ring-black/5 transition duration-300 ease-apple hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-16px_rgb(11_26_69/0.25)]"
    >
      <div className="min-w-0">
        <p className="text-lg leading-snug font-semibold tracking-tight text-balance text-ink">
          {r.from} <span className="text-gold-500">→</span> {r.to}
        </p>
        <p className="mt-1 text-sm text-ink-soft">
          ~{r.distanceKm} km · {r.time}
        </p>
      </div>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-navy-900 transition group-hover:bg-gold-500">
        <ArrowRightIcon className="size-4" />
      </span>
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden className="opacity-50">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-medium">{it.name}</span>
            ) : (
              <Link href={it.path} className="opacity-70 hover:opacity-100">{it.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
