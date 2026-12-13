"use client";

import { track } from "@vercel/analytics";
import { useId, useState } from "react";
import { recommendVehicle } from "@/data/fleet";
import { tripMessage, whatsappHref } from "@/lib/contact";
import { CalendarIcon, MinusIcon, PinIcon, PlusIcon, UsersIcon, WhatsAppIcon } from "./icons";

const places = [
  "Lonavala", "Khandala", "Lonavala Railway Station", "Mumbai Airport (T1)", "Mumbai Airport (T2)", "Pune Airport",
  "Mumbai", "Navi Mumbai", "Thane", "Pune", "Pune Railway Station", "Hinjewadi", "Pawna Lake", "Lohagad Fort",
  "Imagica, Khopoli", "Matheran", "Mahabaleshwar", "Shirdi", "Alibag", "Local sightseeing",
];

/**
 * Four questions, one button: pickup, drop, date, travellers → WhatsApp with the trip filled in.
 * `bar` is the wide search-bar layout for the home hero; `card` is the stacked layout for side columns.
 */
export function TripPlanner({
  variant = "card",
  defaultFrom = "Lonavala",
  defaultTo = "",
  tripType,
  context,
}: {
  variant?: "bar" | "card";
  defaultFrom?: string;
  defaultTo?: string;
  tripType?: string;
  context?: string;
}) {
  const uid = useId();
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [date, setDate] = useState("");
  const [pax, setPax] = useState(2);
  const vehicle = recommendVehicle(pax);

  const message = tripMessage({
    context,
    tripType,
    from,
    to,
    date: date ? new Date(date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "",
    passengers: pax,
    vehicle: vehicle.name,
  });

  const bar = variant === "bar";
  const input = "w-full min-w-0 bg-transparent text-[1rem] font-medium text-ink outline-none placeholder:font-normal placeholder:text-ink-soft/70";

  const fields = (
    <>
      <Field bar={bar} label="Pickup" icon={<PinIcon className="size-5 text-gold-500" />}>
        <input list={`${uid}-places`} value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Pickup" aria-label="Pickup" className={input} />
      </Field>
      <Field bar={bar} label="Drop" icon={<PinIcon className="size-5 text-navy-700" />}>
        <input list={`${uid}-places`} value={to} onChange={(e) => setTo(e.target.value)} placeholder="Where to?" aria-label="Drop" className={input} />
      </Field>
      <Field bar={bar} label="Date" icon={<CalendarIcon className="size-5 text-navy-700" />}>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Travel date" className={`${input} ${date ? "" : "text-ink-soft/70"}`} />
      </Field>
      <Field bar={bar} group label="Travellers" icon={<UsersIcon className="size-5 text-navy-700" />}>
        <span className="flex w-full items-center justify-between gap-2">
          <span className="text-[1rem] font-medium whitespace-nowrap tabular-nums" aria-live="polite">{pax}<span className="max-sm:sr-only"> {pax > 1 ? "people" : "person"}</span></span>
          <span className="flex shrink-0 gap-1.5">
            <Stepper label="Fewer travellers" onClick={() => setPax((p) => Math.max(1, p - 1))}><MinusIcon className="size-4" strokeWidth={2.4} /></Stepper>
            <Stepper label="More travellers" onClick={() => setPax((p) => Math.min(42, p + 1))}><PlusIcon className="size-4" strokeWidth={2.4} /></Stepper>
          </span>
        </span>
      </Field>
      <datalist id={`${uid}-places`}>
        {places.map((p) => <option key={p} value={p} />)}
      </datalist>
    </>
  );

  const cta = (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener"
      onClick={() => track("whatsapp_click", { source: bar ? "hero_planner" : "trip_planner", vehicle: vehicle.shortName, pax })}
      className={`flex shrink-0 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white shadow-[0_10px_28px_-10px_rgb(31_168_85/0.8)] transition duration-300 ease-apple hover:brightness-110 active:scale-[0.98] ${
        bar ? "h-14 w-full px-7 lg:h-[3.75rem]" : "h-14 w-full"
      }`}
    >
      <WhatsAppIcon className="size-5" />
      Get fare
    </a>
  );

  const hint = (
    <p className={`text-sm ${bar ? "text-white/80" : "text-ink-soft"}`}>
      Best fit: <span className={`font-semibold ${bar ? "text-white" : "text-ink"}`}>{vehicle.name}</span>
      <span className="opacity-70"> · {vehicle.seats} seats</span>
    </p>
  );

  if (bar) {
    return (
      <div>
        <div className="grid grid-cols-2 gap-2 rounded-[28px] bg-white p-2.5 shadow-[0_30px_80px_-20px_rgb(7_15_43/0.55)] lg:flex lg:items-center lg:gap-0 lg:rounded-full lg:p-2 lg:pl-3">
          {fields}
          <div className="col-span-2 lg:ml-2">{cta}</div>
        </div>
        <div className="mt-3 px-2">{hint}</div>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] bg-white p-5 shadow-[0_24px_60px_-24px_rgb(7_15_43/0.35)] ring-1 ring-black/5 sm:p-6">
      <p className="text-lg font-bold tracking-tight text-ink">Plan your ride</p>
      <div className="mt-4 grid grid-cols-1 gap-2.5">{fields}</div>
      <div className="mt-4">{cta}</div>
      <div className="mt-3 text-center">{hint}</div>
    </div>
  );
}

function Field({ bar, group = false, label, icon, children }: { bar: boolean; group?: boolean; label: string; icon: React.ReactNode; children: React.ReactNode }) {
  // The travellers stepper holds buttons, so it is a labelled group rather than a <label>.
  const Tag = group ? "div" : "label";
  const groupProps = group ? { role: "group", "aria-label": label } : {};
  if (bar) {
    return (
      <Tag {...groupProps} className="group flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-mist px-3.5 py-2.5 sm:px-4 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-navy-700/20 lg:rounded-full lg:bg-transparent lg:px-5 lg:hover:bg-mist lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-black/10">
        <span className="hidden shrink-0 sm:block">{icon}</span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink">{label}</span>
          {children}
        </span>
      </Tag>
    );
  }
  return (
    <Tag {...groupProps} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-navy-700/25">
      <span className="shrink-0">{icon}</span>
      {!group && <span className="sr-only">{label}</span>}
      {children}
    </Tag>
  );
}

function Stepper({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-navy-900 shadow-sm ring-1 ring-black/10 transition hover:bg-gold-100 active:scale-90"
    >
      {children}
    </button>
  );
}
