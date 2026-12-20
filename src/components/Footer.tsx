import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/data/site";
import { fleet } from "@/data/fleet";
import { tours } from "@/data/tours";
import { routes } from "@/data/routes";
import { Logo } from "./Logo";
import { telHref, whatsappHref } from "@/lib/contact";

// Prerendered: the year is fixed when the page is built, and refreshed on each deploy.
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  const addr = [site.address.street, site.address.locality, `${site.address.region} ${site.address.postalCode}`]
    .filter(Boolean)
    .join(", ");
  return (
    <footer className="bg-navy-950 pb-28 text-white/70 sm:pb-0">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo tone="light" className="h-20 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Your trusted taxi service in Lonavala. Sightseeing, airport transfers, outstation trips and group bus hire.
            </p>
            <address className="mt-6 space-y-1.5 text-sm not-italic">
              <div>{addr}</div>
              <div>
                <a className="hover:text-white" href={telHref}>{site.phoneDisplay}</a>
                {" · "}
                <a className="hover:text-white" href={whatsappHref()} target="_blank" rel="noopener">WhatsApp</a>
              </div>
              {site.email && (
                <div>
                  <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              )}
              <div>{site.hours}</div>
            </address>
          </div>
          <FooterCol title="Fleet" links={fleet.map((v) => ({ href: `/fleet/${v.slug}`, label: `${v.shortName} · ${v.seats} seats` }))} />
          <FooterCol title="Tours" links={tours.map((t) => ({ href: `/tours/${t.slug}`, label: t.title }))} />
          <FooterCol
            title="Taxi routes"
            links={routes.filter((r) => r.popular).map((r) => ({ href: `/taxi/${r.slug}`, label: `${r.from} to ${r.to}` }))}
          />
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}, {site.address.locality}. All rights reserved.{" "}
            <Link href="/image-credits" className="underline-offset-2 hover:text-white hover:underline">Photo credits</Link>
            {" · "}
            <Link href="/ola-uber-lonavala" className="underline-offset-2 hover:text-white hover:underline">Local taxi in Lonavala</Link>
            {" · "}
            <Link href="/lonavala-places-to-visit" className="underline-offset-2 hover:text-white hover:underline">Places to visit in Lonavala</Link>
          </p>
          <PoweredBy />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "Powered by Thakur Ventures" lockup (white-text logo for the dark footer). */
function PoweredBy() {
  const { name, url, logoLight } = site.poweredBy;
  const mark = logoLight ? (
    <Image src={logoLight} alt={name} width={600} height={109} className="h-9 w-auto" />
  ) : (
    <span className="text-sm font-extrabold tracking-[0.16em] text-gold-400 uppercase">{name}</span>
  );
  return (
    <p className="flex items-center gap-3">
      <span className="text-white/50">Powered by</span>
      {url ? (
        <a href={url} target="_blank" rel="noopener" className="transition-opacity hover:opacity-80" aria-label={name}>{mark}</a>
      ) : (
        mark
      )}
    </p>
  );
}
