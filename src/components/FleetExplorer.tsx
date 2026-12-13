"use client";

import Link from "next/link";
import { useState } from "react";
import { fleet, recommendVehicle } from "@/data/fleet";
import { tripMessage } from "@/lib/contact";
import { VehicleVisual } from "./ui";
import { WhatsAppButton } from "./ContactButtons";
import { ArrowRightIcon, BagIcon, SeatIcon } from "./icons";

/** Slide to your group size; the right vehicle glides in. Tap any thumbnail to compare. */
export function FleetExplorer() {
  const [pax, setPax] = useState(4);
  const [selected, setSelected] = useState(recommendVehicle(4).slug);
  const active = fleet.find((v) => v.slug === selected)!;

  const onPax = (n: number) => {
    setPax(n);
    setSelected(recommendVehicle(n).slug);
  };

  return (
    <div className="reveal">
      <div className="grid grid-cols-1 overflow-hidden rounded-[32px] bg-white shadow-[0_30px_80px_-40px_rgb(7_15_43/0.35)] ring-1 ring-black/5 lg:grid-cols-[1.5fr_1fr]">
        {/* Stage */}
        <div className="relative aspect-[16/10] bg-mist lg:aspect-auto lg:min-h-[440px]">
          {fleet.map((v) => (
            <div
              key={v.slug}
              aria-hidden={v.slug !== active.slug}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-apple ${
                v.slug === active.slug ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0"
              }`}
            >
              <VehicleVisual v={v} sizes="(min-width:1024px) 60vw, 100vw" />
            </div>
          ))}
        </div>

        {/* Controls + details */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-baseline justify-between">
            <label htmlFor="pax" className="font-semibold text-ink">How many of you?</label>
            <span className="text-4xl font-bold tracking-tight tabular-nums text-navy-900">{pax}</span>
          </div>
          <input
            id="pax"
            type="range"
            min={1}
            max={42}
            value={pax}
            onChange={(e) => onPax(Number(e.target.value))}
            className="slider mt-4 w-full"
            style={{ ["--fill" as string]: `${((pax - 1) / 41) * 100}%` }}
            aria-valuetext={`${pax} travellers`}
          />

          <div className="mt-8 border-t border-black/5 pt-6">
            <p className="text-sm font-medium text-ink-soft">{active.type}</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{active.name}</h3>
            <p className="mt-2 text-ink-soft">{active.tagline}</p>
            <div className="mt-4 flex gap-5 text-sm font-semibold text-ink">
              <span className="flex items-center gap-1.5"><SeatIcon className="size-4 text-navy-700" />{active.seats} seats</span>
              <span className="flex items-center gap-1.5"><BagIcon className="size-4 text-navy-700" />{active.bags} bags</span>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            <WhatsAppButton source="fleet_explorer" message={tripMessage({ vehicle: active.name, passengers: pax })}>
              Get a quote
            </WhatsAppButton>
            <Link
              href={`/fleet/${active.slug}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[0.95rem] font-semibold text-navy-900 ring-1 ring-navy-900/15 transition hover:bg-mist"
            >
              {active.shortName} details <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="rail -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:grid lg:grid-cols-8 lg:px-0">
        {fleet.map((v) => {
          const on = v.slug === active.slug;
          return (
            <button
              key={v.slug}
              type="button"
              onClick={() => setSelected(v.slug)}
              aria-pressed={on}
              className={`shrink-0 rounded-2xl px-4 py-3 text-left transition duration-300 ${
                on ? "bg-navy-900 text-white" : "bg-white text-ink ring-1 ring-black/5 hover:bg-mist"
              } ${v.seats >= pax || on ? "" : "opacity-50"}`}
            >
              <span className="block text-sm font-semibold whitespace-nowrap">{v.shortName}</span>
              <span className={`block text-xs ${on ? "text-white/70" : "text-ink-soft"}`}>{v.seats} seats</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
