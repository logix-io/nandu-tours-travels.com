# Nandu Tours: Instagram & YouTube ad kit

Everything in `out/` is ready to upload. Re-render after any change with `npm run ads`
(stills only: `npm run ads -- stills`, promo films only: `npm run ads -- promo`).
Contact details come from `src/data/site.ts`.

> **Before you run ads:** add the real phone/WhatsApp number to `src/data/site.ts` and re-render.
> Until then the creatives show the website instead of a number.
> The Thakur Ventures logo comes from `branding/brand_thakur_venture.png` (copies in `public/brand/thakur-ventures*.png`).

## The files

| File | Size | Use it for |
|---|---|---|
| `promo-30s-9x16.mp4` | 1080×1920, 30 s | **Main brand promo.** Reels, Shorts, Stories, Instagram profile highlight (use the `whatsapp-` file for WhatsApp) |
| `promo-30s-16x9.mp4` | 1920×1080, 30 s | **Main brand promo.** YouTube video and in-stream ad, Facebook, website or Google Business Profile video |
| `whatsapp-promo-30s.mp4` (+ `-generic`) | 720×1280, 30 s, ~2 MB | **WhatsApp Status and chats.** Small enough to send without WhatsApp rejecting or crushing it |
| `whatsapp-15s.mp4` | 720×1280, 15 s, ~1 MB | WhatsApp Status, short version |
| `promo-30s-*-generic.mp4` | same | Same films, saying "App cabs" instead of naming Ola/Uber (use if an ad is rejected) |
| `*.txt` next to each video | text | **Title, description, tags, caption and ad text for that video**, ready to paste |
| `VIDEO-COPY.md` | text | All of the above in one file |
| `reel-15s-9x16.mp4` | 1080×1920, 15 s | Instagram Reels ad, Facebook Reels, YouTube Shorts |
| `yt-ad-15s-16x9.mp4` | 1920×1080, 15 s | YouTube in-stream ad (skippable), also Facebook feed video |
| `ig-feed-local-cab.png` | 1080×1350 | Instagram feed post / ad: the Ola & Uber message |
| `ig-feed-local-cab-generic.png` | 1080×1350 | Same, says "App cabs" instead of brand names (use if an ad gets rejected) |
| `ig-feed-fleet.png` | 1080×1350 | Feed post / ad: 1 to 42 seats (groups, families) |
| `ig-feed-sightseeing.png` | 1080×1350 | Feed post / ad: Lonavala sightseeing |
| `ig-story-local-cab.png` (+ `-generic`) | 1080×1920 | Instagram/Facebook Stories ad, Reel cover |
| `yt-thumbnail.png` | 1280×720 | Thumbnail for the YouTube ad / video |
| `yt-channel-banner.png` | 2560×1440 | YouTube channel banner (text sits inside the safe area) |

Every video has **music and sound effects**: original built-in sounds (no licence, no Content ID claims),
timed to the scenes and levelled for YouTube/Instagram. To use Pixabay music or effects instead, see
[`audio/README.md`](audio/README.md). Re-mix in seconds with `npm run ads -- sound`.

## The 30 s promo, scene by scene

| Time | Scene |
|---|---|
| 0–4 s | Lonavala hills: "Hills. Lakes. Forts." |
| 4–8 s | Sightseeing: "Every viewpoint. One local driver." with six stops |
| 8–11.5 s | Heads up: Ola, Uber & outside cabs can't pick you up in Lonavala |
| 11.5–15.5 s | "We can." The Nandu cab drives in |
| 15.5–20.5 s | Fleet: 1 to 42 seats, Sedan to 42-seat coach |
| 20.5–24.5 s | Services: local taxi, airport transfers, sightseeing, outstation |
| 24.5–27.8 s | Nandu logo, WhatsApp button, website |
| 27.8–30 s | Powered by Thakur Ventures |

For a 15 s cut, use `reel-15s-9x16.mp4` / `yt-ad-15s-16x9.mp4` (scenes 1, 3, 4 and the end card).
Photos in the promo are public domain (Tiger Point, Ertiga) or your own brand art, so no credits are needed.

## Campaign idea: "We can."

Visitors arrive in Lonavala by app cab and find they can't book one back. That's the moment we win.
**Ola, Uber and outside cabs can't pick you up in Lonavala. We can.**

Supporting messages: 1 to 42 seats · local drivers · sightseeing · airport drops · group buses.

## Video titles & descriptions

Each video has a matching `.txt` in `out/` (for example `promo-30s-16x9.txt`) with:
YouTube title, description and tags · Instagram/Facebook caption and link · Google Ads headline,
call to action, long headline and description · Meta ads primary text, headline and description.
Links carry UTM tags naming the exact video, so Vercel Analytics shows which one brings visitors.

They're generated from `src/copy.mjs` by `npm run ads` (or `npm run ads -- copy` for text only, in a second).
The phone number goes in automatically once it's set in `src/data/site.ts`, `-generic` videos get copy
that never names Ola or Uber, and every field is checked against the platform's character limit.

## Instagram copy (still images)

**Reel / feed: local cab**
> Lonavala weekend sorted? Don't get stuck on the way back. 🚕
> Ola, Uber and outside cabs can't pick you up in Lonavala. We can.
> WhatsApp us your pickup, drop, date and group size for a clear fare.
> 🌐 nandu-tours-travels.com

**Feed: fleet**
> Two of you or forty-two. 🚐
> Sedans, Ertiga, Innova Crysta, 12 seater Winger and 20/32/42 seater coaches, all with local drivers.
> Weddings, offsites, school trips, family getaways. WhatsApp for a group quote.

**Feed: sightseeing**
> Tiger Point at sunrise, Bhushi Dam in the rain, Karla Caves after lunch. ⛰️
> Private Lonavala sightseeing with a driver who knows every viewpoint. Hotel pickup included.
> WhatsApp to plan your day.

**Hashtags** (pick 8–12): #Lonavala #Khandala #LonavalaDiaries #LonavalaTrip #LonavalaTaxi #PuneTravel
#MumbaiWeekend #WeekendGetaway #Sahyadri #MonsoonInLonavala #MaharashtraTourism #PawnaLake #Lohagad

## YouTube copy (thumbnail / 15 s ad, see the .txt files for every video)

**Ad / video title:** No Ola or Uber in Lonavala? Here's how to get a cab
**Description:**
> Ola, Uber and outside cabs can't pick you up inside Lonavala. Nandu Tours and Travels is a local,
> permitted taxi service: sedans to 42-seat coaches, Lonavala sightseeing, Mumbai & Pune airport
> transfers and outstation trips. WhatsApp for a fare: https://nandu-tours-travels.com/ola-uber-lonavala

**In-stream ad headline (15 chars max):** Local Lonavala cab
**Call to action:** Book now → `https://nandu-tours-travels.com/?utm_source=youtube&utm_medium=video&utm_campaign=we-can`

## Who to target

- **Where:** Mumbai, Thane, Navi Mumbai, Pune and Pimpri-Chinchwad (they're the visitors), plus a
  15 km radius around Lonavala (people already there, looking for a ride back).
- **Who:** 22–55, interests in weekend getaways, travel, trekking, hotels/resorts, weddings (for the fleet post).
- **When:** Thursday to Sunday, and the whole monsoon season (June–September) when Lonavala traffic peaks.
- **Link each ad to the matching page** (with UTM tags so Vercel Analytics shows what worked):
  - Local cab ads → `/ola-uber-lonavala?utm_source=instagram&utm_medium=paid&utm_campaign=we-can`
  - Fleet ad → `/fleet?utm_source=instagram&utm_medium=paid&utm_campaign=fleet`
  - Sightseeing ad → `/tours?utm_source=instagram&utm_medium=paid&utm_campaign=sightseeing`
- **Start small:** run each creative with a small daily budget for a week, keep the one with the most
  WhatsApp clicks (`whatsapp_click` events in Vercel Analytics), then move budget to it.

## Rules to stay within

- **Naming Ola and Uber.** The claim is factual and widely reported, but ad platforms can reject ads
  that name other brands. If one is rejected, switch to the `-generic` version ("App cabs").
  Never use their logos.
- **Photos.** These creatives use only your own brand images, a CC0 Lonavala photo and the site's
  illustrations, so no photo credit is needed. Don't add the website's other Wikimedia photos to ads
  without crediting the photographer.
- **No made-up prices or reviews.** Add real fares or real Google reviews only.
