# Nandu Tours and Travels: nandu-tours-travels.com

Next.js 16 site for a Lonavala taxi, car rental and bus hire business. Powered by Thakur Ventures.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages are statically pre-rendered)
```

## Before going live: fill these in

| What | Where |
| --- | --- |
| Email, street address, hours (phone and WhatsApp are set) | `src/data/site.ts` (search `TODO(owner)`) |
| Google Business Profile + "review us" link, social links | `src/data/site.ts` |
| Real customer reviews (never invented ones) | `src/data/content.ts` → `reviews` |
| Per-km fares (optional; otherwise cards say "Instant quote") | `src/data/fleet.ts` → `ratePerKm` |
| Own interior photos | replace the Commons photos listed in `src/data/gallery.ts` |
| Enable Vercel Analytics + Speed Insights | Vercel dashboard → project → Analytics → Enable, and Speed Insights → Enable |
| Google Search Console verification token | `src/app/layout.tsx` → `metadata.verification` |
| Photos of your own vehicles | replace files in `public/images/fleet/` (keep the names), or add `image` to the Winger/buses in `src/data/fleet.ts` |

All content lives in `src/data/`: fleet, tours, taxi routes, FAQs and promises. Adding a tour or route there creates its page,
sitemap entry and structured data automatically.

## Deploy (Vercel)

1. Push this folder to a GitHub repo and import it in Vercel (framework: Next.js, no settings needed).
2. In Vercel → Project → Domains, add `nandu-tours-travels.com` and `www.nandu-tours-travels.com`, then set the DNS records Vercel shows at your domain registrar.
3. Enable **Analytics** and **Speed Insights** in the Vercel dashboard. Call and WhatsApp clicks are tracked as `call_click` / `whatsapp_click` events, with the page section as `source`.
4. Submit `https://www.nandu-tours-travels.com/sitemap.xml` in Google Search Console.

## What's built in for SEO

- 42 statically pre-rendered pages: 8 vehicle pages, 7 tours, 10 taxi routes, plus groups, fleet, tours, taxi and contact.
- Unique title, description and canonical on every page, plus Open Graph share images.
- Structured data: TravelAgency/LocalBusiness, Service, TouristTrip, FAQPage and BreadcrumbList.
- `sitemap.xml` (with images), `robots.txt` and a web manifest.
- AVIF/WebP images, Core Web Vitals-friendly (hero preloaded, everything else lazy).

## Images

Place and vehicle photos come from Wikimedia Commons under CC / public-domain licences. Attribution is on `/image-credits`
(data: `src/data/image-credits.json`). Car photos were edited: number plates replaced with blank yellow commercial plates,
third-party branding removed. The Winger and buses use built-in illustrations (`src/components/VehicleArt.tsx`) until
real fleet photos are added.

## Brand assets

Source files from the owner live in `branding/` (`logo.png`, `landing.png`). Web versions are generated into `public/brand/`:
`nandu-wordmark.png` / `nandu-wordmark-light.png` (header, footer), `nandu-logo.png` (Google structured data),
`nandu-cab.webp` (branded cab, cropped from the landing banner), `og.png` (default social share image) and app icons.
`src/app/icon.png`, `apple-icon.png` and `opengraph-image.png` are the favicon and home-page share image.

## Ads

Instagram and YouTube creatives live in `marketing/` (see `marketing/README.md`). Re-render with `npm run ads`.
