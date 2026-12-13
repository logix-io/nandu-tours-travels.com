import Image from "next/image";
import credits from "@/data/image-credits.json";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui";

export const metadata = {
  ...pageMetadata({
    title: "Photo credits",
    description: "Attribution for photographs used on this site under Creative Commons and public-domain licences.",
    path: "/image-credits",
  }),
  robots: { index: false, follow: true },
};

type Credit = { file: string; title: string; author: string; license: string; source: string; changes?: string };

export default function CreditsPage() {
  return (
    <Section className="!pt-28 sm:!pt-32">
      <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">Photo credits</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Vehicle photos show the model. Number plates have been replaced with blank yellow commercial plates and third-party branding removed.
        Place photos are by the photographers below, via Wikimedia Commons. Thank you!
      </p>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(credits as Credit[]).map((c) => (
          <li key={c.file} className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
            <div className="relative aspect-[16/10]">
              <Image src={c.file} alt={c.title} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
            </div>
            <div className="p-5 text-sm">
              <p className="font-semibold text-ink">{c.title}</p>
              <p className="mt-1 text-ink-soft">
                By {c.author || "unknown"} · {c.license}
                {c.changes ? ` · ${c.changes}` : ""}
              </p>
              <a href={c.source} className="mt-2 inline-block font-medium text-navy-800 hover:underline" target="_blank" rel="noopener nofollow">
                Source
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
