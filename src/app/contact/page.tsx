import { site } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { telHref, whatsappHref } from "@/lib/contact";
import { JsonLd } from "@/components/JsonLd";
import { TripPlanner } from "@/components/TripPlanner";
import { CallButton, WhatsAppButton } from "@/components/ContactButtons";
import { Breadcrumbs, Section } from "@/components/ui";
import { ClockIcon, PinIcon } from "@/components/icons";

export const metadata = pageMetadata({
  title: "Contact & Book a Taxi in Lonavala",
  description: `Call or WhatsApp ${site.name} to book a taxi, car or bus in Lonavala. ${site.hours}.`,
  path: "/contact",
});

export default function ContactPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];
  const addr = [site.address.street, site.address.locality, site.address.region, site.address.postalCode].filter(Boolean).join(", ");
  const mapQuery = encodeURIComponent(`${site.name}, ${addr}`);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Section className="!pt-28 sm:!pt-32">
        <div className="text-ink-soft"><Breadcrumbs items={crumbs} /></div>
        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-6xl">Book a taxi in Lonavala.</h1>
            <p className="mt-5 text-xl leading-relaxed text-ink-soft">
              WhatsApp is fastest. Send your route, date and headcount for a clear fare.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" source="contact_page">WhatsApp us</WhatsAppButton>
              <CallButton size="lg" source="contact_page">{site.phoneDisplay}</CallButton>
            </div>
            <dl className="mt-12 space-y-6">
              <div className="flex gap-4">
                <PinIcon className="mt-1 size-6 shrink-0 text-gold-500" />
                <div>
                  <dt className="font-semibold text-ink">Based in</dt>
                  <dd className="text-ink-soft">{addr}</dd>
                  <dd>
                    <a
                      className="text-sm font-semibold text-navy-800 hover:underline"
                      href={site.googleBusinessUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noopener"
                    >
                      See us on Google Maps
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <ClockIcon className="mt-1 size-6 shrink-0 text-gold-500" />
                <div>
                  <dt className="font-semibold text-ink">Hours</dt>
                  <dd className="text-ink-soft">{site.hours}</dd>
                </div>
              </div>
            </dl>
            <p className="mt-10 text-sm text-ink-soft">
              Phone: <a href={telHref} className="font-medium text-ink">{site.phoneDisplay}</a> · WhatsApp:{" "}
              <a href={whatsappHref()} className="font-medium text-ink" target="_blank" rel="noopener">+{site.whatsapp}</a>
            </p>
          </div>
          <TripPlanner />
        </div>
      </Section>
    </>
  );
}
