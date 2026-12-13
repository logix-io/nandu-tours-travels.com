"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import wordmark from "../../public/brand/nandu-wordmark.png";
import wordmarkLight from "../../public/brand/nandu-wordmark-light.png";
import { CallButton, WhatsAppButton } from "./ContactButtons";
import { CloseIcon, MenuIcon } from "./icons";

const nav = [
  { href: "/fleet", label: "Fleet" },
  { href: "/tours", label: "Tours" },
  { href: "/taxi", label: "Taxi" },
  { href: "/group-bus-hire", label: "Group travel" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const solid = scrolled || !overHero || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,color] duration-500 ease-apple ${
        solid ? "bg-white/75 shadow-[0_1px_0_rgb(0_0_0/0.06)] backdrop-blur-2xl backdrop-saturate-150" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="relative shrink-0" aria-label="Nandu Tours and Travels, home">
          <Image
            src={wordmark}
            alt="Nandu Tours and Travels logo"
            sizes="130px"
            preload
            className={`h-[52px] w-auto transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`}
          />
          <Image
            src={wordmarkLight}
            alt=""
            sizes="130px"
            preload={overHero}
            className={`absolute inset-0 h-[52px] w-auto transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`}
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  solid
                    ? active ? "bg-navy-900 text-white" : "text-ink hover:bg-black/5"
                    : active ? "bg-white text-navy-900" : "text-white/90 hover:bg-white/15"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <CallButton source="header" tone={solid ? "light" : "glass"} className="!h-10 !px-4 text-sm">
              Call
            </CallButton>
            <WhatsAppButton source="header" className="!h-10 !px-4 text-sm">
              WhatsApp
            </WhatsAppButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-10 place-items-center rounded-full lg:hidden ${solid ? "text-ink hover:bg-black/5" : "text-white hover:bg-white/15"}`}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-apple lg:hidden ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="space-y-1 px-5 pb-6">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-semibold text-ink hover:bg-black/5">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
