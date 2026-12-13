import { reviews } from "@/data/content";
import { site } from "@/data/site";
import { StarIcon } from "./icons";
import { SectionHeading } from "./ui";

/**
 * Social proof. Shows real customer reviews from src/data/content.ts.
 * Until those exist, it shows a "review us on Google" panel instead of placeholder text,
 * because fake testimonials hurt trust (and break Google + consumer-protection rules).
 */
export function Reviews() {
  const googleLink = site.googleReviewUrl || site.googleBusinessUrl;
  return (
    <div>
      <SectionHeading
        eyebrow="Reviews"
        title="Travellers say it best."
        lead="Real words from families, couples and companies who rode with us."
      />
      {reviews.length > 0 ? (
        <div className="rail -mx-5 mt-12 flex gap-5 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {reviews.map((r) => (
            <figure
              key={r.name + r.date}
              className="reveal flex w-[85vw] max-w-sm shrink-0 flex-col rounded-[28px] bg-white p-7 ring-1 ring-black/5 lg:w-auto lg:max-w-none"
            >
              <div className="flex gap-0.5 text-gold-500" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className={`size-5 ${i < r.rating ? "" : "opacity-20"}`} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">“{r.text}”</blockquote>
              <figcaption className="mt-6 flex items-center justify-between text-sm">
                <span>
                  <span className="block font-semibold text-ink">{r.name}</span>
                  <span className="text-ink-soft">{r.context}</span>
                </span>
                <span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink-soft">{r.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="reveal mt-12 grid items-center gap-8 rounded-[32px] bg-white p-8 ring-1 ring-black/5 sm:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="flex gap-1 text-gold-500" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} className="size-7" />)}
            </div>
            <p className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">Travelled with Nandu? Tell the next traveller.</p>
            <p className="mt-3 max-w-xl text-ink-soft">
              Your review on Google helps other families pick a driver they can trust. It takes 30 seconds.
            </p>
          </div>
          {googleLink ? (
            <a
              href={googleLink}
              target="_blank"
              rel="noopener"
              className="inline-flex h-14 items-center justify-center rounded-full bg-navy-900 px-8 font-semibold text-white transition hover:bg-navy-800"
            >
              Review us on Google
            </a>
          ) : null}
        </div>
      )}
    </div>
  );
}
