# Video sound

Every video in `marketing/out/` has music and sound effects. They come from `builtin/`: original
sounds made by `python marketing/src/make_audio.py`. They're yours outright, so there's no licence and no
YouTube Content ID claim to worry about.

To use a Pixabay track or effect instead, download it and save it **in this folder** with the slot's
name below (`.mp3`, `.wav`, `.ogg` or `.m4a`), then run:

```
npm run ads -- sound
```

That re-mixes all six videos in about 10 seconds and prints which sounds it used. Delete your file to go
back to the built-in one.

## Slots

| Name | Plays at | What to look for on Pixabay | Search |
|---|---|---|---|
| `music-promo` | whole 30 s promo | Upbeat, bright travel / summer pop, 100–125 BPM, no vocals | [upbeat travel](https://pixabay.com/music/search/upbeat%20travel/) · [happy road trip](https://pixabay.com/music/search/road%20trip/) · [indian upbeat](https://pixabay.com/music/search/indian%20upbeat/) |
| `music-short` | whole 15 s ads | Same feel; one with a clear beat drop works best | same as above |
| `whoosh` | every scene change | Short (≤1 s) air swoosh / transition | [whoosh](https://pixabay.com/sound-effects/search/whoosh/) |
| `impact` | "We can." | Cinematic hit / boom, ~1–2 s | [cinematic impact](https://pixabay.com/sound-effects/search/cinematic%20impact/) |
| `carpass` | cab drives in | Car passing by, ~1.5 s | [car pass by](https://pixabay.com/sound-effects/search/car%20pass%20by/) |
| `ding` | WhatsApp button | Message / notification chime | [notification](https://pixabay.com/sound-effects/search/notification/) |
| `shimmer` | Thakur Ventures logo | Sparkle / magic chime / logo reveal | [logo reveal](https://pixabay.com/sound-effects/search/logo%20reveal/) |
| `pop` | tags and icons appearing | Soft bubble pop / UI pop | [ui pop](https://pixabay.com/sound-effects/search/ui%20pop/) |
| `tick` | chips and seat rows | Tiny click / UI tick | [ui click](https://pixabay.com/sound-effects/search/ui%20click/) |

## Fine-tuning (optional)

Create `settings.json` here to start a song part-way through or change a level:

```json
{
  "music-promo": { "start": 12.5, "volume": 0.6 },
  "music-short": { "start": 31 },
  "impact": { "volume": 0.7 }
}
```

- `start`: seconds to skip at the start of the file, e.g. to begin on the chorus. Songs are cut to the
  video length and faded out over the last 1.5 s.
- `volume`: multiplies the level (music default 0.55; 1 = unchanged for effects).

The final mix is levelled to -14 LUFS with peaks under -1 dB, the loudness YouTube and Instagram use, so
there's no need to match levels by hand.

## Pixabay licence: what to know

- Pixabay music and sound effects are free for commercial use, including ads, with no credit required
  ([licence summary](https://pixabay.com/service/license-summary/), [FAQ](https://pixabay.com/service/faq/)).
- **YouTube Content ID:** some Pixabay musicians register their tracks with Content ID, so a YouTube
  upload can get a copyright claim even though the use is allowed. If that happens, dispute it with the
  licence certificate from the track's Pixabay page. Built-in music avoids this entirely.
- Sound effects rarely have Content ID; music is where claims come from.
- Don't use Pixabay sounds in a jingle or logo sound you'd want to trademark. They're non-exclusive.
- Download by hand from the website. Pixabay's terms don't allow scripts or bots to download content.
