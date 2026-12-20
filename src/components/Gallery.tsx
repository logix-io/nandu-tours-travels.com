"use client";

import { track } from "@vercel/analytics";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gallery } from "@/data/gallery";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons";

/**
 * "Step inside": a snap rail of cabin photos. Tapping one opens it full-screen in a native
 * <dialog> (Esc / backdrop / arrow keys to navigate). Images stay in the HTML for Google Images.
 */
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const item = gallery[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    track("gallery_open", { vehicle: gallery[i].title });
  };
  const step = (d: number) => setIndex((i) => (i + d + gallery.length) % gallery.length);

  return (
    <>
      <ul className="rail -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
        {gallery.map((g, i) => (
          <li key={g.src} className="reveal w-[78vw] max-w-[360px] shrink-0 lg:w-auto lg:max-w-none">
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden lg:aspect-[4/3] rounded-[28px] bg-navy-900 text-left"
              aria-label={`View ${g.title} interior`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width:1024px) 33vw, 78vw"
                className="object-cover transition-transform duration-[1.2s] ease-apple group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="block text-xl font-bold tracking-tight">{g.title}</span>
                <span className="mt-1 block text-sm text-white/80">{g.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {gallery.some((g) => g.representative) && (
        <p className="mt-4 text-sm text-ink-soft">Photos show each model&apos;s cabin. Your ride is one of our own white, yellow-plate vehicles.</p>
      )}

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={`${item.title} interior`}
        className="m-auto w-[min(1100px,94vw)] overflow-hidden rounded-[28px] bg-navy-950 p-0 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="relative max-h-[72vh] w-full" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <Image key={item.src} src={item.src} alt={item.alt} fill loading="eager" sizes="94vw" className="object-contain" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div>
            <p className="text-lg font-bold">{item.title}</p>
            <p className="text-sm text-white/70">{item.caption}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/fleet/${item.vehicleSlug}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-navy-900"
            >
              View {item.title} <ArrowRightIcon className="size-4" />
            </Link>
            <NavButton label="Previous photo" onClick={() => step(-1)}><ChevronLeftIcon className="size-5" /></NavButton>
            <NavButton label="Next photo" onClick={() => step(1)}><ChevronRightIcon className="size-5" /></NavButton>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close"
              className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"
    >
      {children}
    </button>
  );
}
