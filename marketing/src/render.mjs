// Renders the Nandu Tours ad creatives (Instagram + YouTube) from HTML templates.
//
//   npm run ads            → all stills + both videos into marketing/out/
//   npm run ads -- stills  → stills only (fast)
//   npm run ads -- promo   → the 30 s promo films only
//   npm run ads -- sound   → re-mix music + sound effects only (after changing marketing/audio/)
//   npm run ads -- copy    → only the titles/descriptions (.txt next to each video + VIDEO-COPY.md)
//   npm run ads -- frames 2 6 14 → preview frames of the promo at those seconds (marketing/.build)
//
// Needs Google Chrome installed (uses it via playwright-core) and ffmpeg on PATH for the videos.
// Contact details come from src/data/site.ts, so re-run this after the real phone number is added.

import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { videoCopy } from "./copy.mjs";
import { addSound, CUES, soundFinder, whatsappVersion } from "./sound.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const out = path.join(root, "marketing/out");
const build = path.join(root, "marketing/.build");
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(build, { recursive: true });

// ── Contact details from the site config ───────────────────────────────
const siteTs = fs.readFileSync(path.join(root, "src/data/site.ts"), "utf8");
const phoneDisplay = /phoneDisplay:\s*"([^"]+)"/.exec(siteTs)?.[1] ?? "";
const hasPhone = phoneDisplay && !/0000/.test(phoneDisplay);
const whatsappDigits = /whatsapp:\s*"(\d+)"/.exec(siteTs)?.[1] ?? null;
const domain = "nandu-tours-travels.com";

if (!hasPhone) console.warn("! Phone number is still a placeholder in src/data/site.ts. Ads show the website instead.");

const asset = (p) => pathToFileURL(path.join(root, p)).href;

// "Powered by Thakur Ventures" lockup. Logo files are made from branding/brand_thakur_venture.png
// (public/brand/thakur-ventures*.png: original colours for light backgrounds, "-light" for dark ones).
const poweredBy = (size, onLight = false) =>
  `<div style="display:inline-flex;align-items:center;gap:${size * 0.6}px;font-size:${size}px"><span style="opacity:.7;font-weight:500">Powered by</span>` +
  `<img src="${asset(`public/brand/thakur-ventures${onLight ? "" : "-light"}@2x.png`)}" style="height:${size * 1.9}px"></div>`;
const A = {
  logo: asset("public/brand/nandu-logo.png"),
  wordLight: asset("public/brand/nandu-wordmark-light.png"),
  cab: asset("public/brand/nandu-cab.webp"),
  hills: asset("public/images/places/tiger-point-lonavala.webp"), // CC0, safe for ads without credit
  banner: asset("branding/landing.png"),
  ertiga: asset("public/images/fleet/maruti-ertiga.webp"), // public domain
  tv: asset("public/brand/thakur-ventures@2x.png"),
};

// ── Shared look ────────────────────────────────────────────────────────
const css = `
*{box-sizing:border-box;margin:0;padding:0}
:root{--navy:#0b1a45;--navy-d:#070f2b;--gold:#f5b301;--gold-l:#ffc928;--wa:#1fa855;--u:calc(min(var(--w),var(--h))/100)}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:'Plus Jakarta Sans',sans-serif;color:#fff;background:var(--navy-d);position:relative;-webkit-font-smoothing:antialiased}
.script{font-family:'Kaushan Script',cursive;color:var(--gold-l)}
.h{font-weight:800;letter-spacing:-.035em;line-height:1.02}
.gold{color:var(--gold-l)}
.pill{display:inline-flex;align-items:center;gap:calc(var(--u)*1.2);border-radius:999px;font-weight:700}
.wa{background:var(--wa);color:#fff;padding:calc(var(--u)*2.2) calc(var(--u)*4.4);font-size:calc(var(--u)*3.6);box-shadow:0 calc(var(--u)*1.5) calc(var(--u)*4) rgba(31,168,85,.45)}
.chip{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);padding:calc(var(--u)*1.3) calc(var(--u)*2.6);font-size:calc(var(--u)*2.7);font-weight:600}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0}
.abs{position:absolute}
`;
const waIcon = `<svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91A9.9 9.9 0 0 0 12.04 2m4.53 12c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.37-2.94c-.14-.25 0-.38.11-.5l.37-.43c.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.48a.9.9 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.74 1.59.69 2.2.75 2.97.63.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28"/></svg>`;
const page = (w, h, body, extraCss = "") =>
  `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Kaushan+Script&display=block"><style>:root{--w:${w}px;--h:${h}px}${css}${extraCss}</style></head><body>${body}</body></html>`;

// "named" = mentions Ola/Uber by name; "generic" = says "app cabs" (safer for ad review / trademark rules)
const appLine = (named) => (named ? "Ola, Uber &amp; outside cabs" : "App cabs &amp; outside taxis");

// ── Stills ─────────────────────────────────────────────────────────────
const footer = (u) => `
  <div class="abs" style="left:${u * 6}px;right:${u * 6}px;bottom:${u * 5}px;display:flex;align-items:center;justify-content:space-between;gap:${u * 3}px">
    <img src="${A.wordLight}" style="height:${u * 11}px">
    <span class="pill wa">${waIcon}${hasPhone ? phoneDisplay : "WhatsApp to book"}</span>
  </div>`;

const stills = {
  // Instagram feed 4:5
  "ig-feed-local-cab": (named = true) => {
    const W = 1080, H = 1350, u = W / 100;
    return [W, H, page(W, H, `
      <img class="bg" src="${A.hills}" style="filter:saturate(1.1)">
      <div class="shade" style="background:linear-gradient(180deg,rgba(7,15,43,.92) 0%,rgba(7,15,43,.55) 42%,rgba(7,15,43,.2) 60%,rgba(7,15,43,.95) 100%)"></div>
      <div class="abs" style="left:${u * 6}px;right:${u * 6}px;top:${u * 7}px">
        <div class="pill" style="background:var(--gold-l);color:var(--navy-d);padding:${u * 1.4}px ${u * 3}px;font-size:${u * 3}px">Visiting Lonavala?</div>
        <div class="h" style="font-size:${u * 9.2}px;margin-top:${u * 4}px">${appLine(named)} can't pick you up here.</div>
        <div class="h gold" style="font-size:${u * 9.2}px;margin-top:${u * 2}px">We can.</div>
      </div>
      <img class="abs" src="${A.cab}" style="left:${u * 4}px;right:${u * 4}px;bottom:${u * 20}px;width:${u * 92}px;border-radius:${u * 4}px;box-shadow:0 ${u * 3}px ${u * 8}px rgba(0,0,0,.5)">
      ${footer(u)}`)];
  },
  "ig-feed-fleet": () => {
    const W = 1080, H = 1350, u = W / 100;
    const rows = [["Sedan", "4"], ["Ertiga", "6"], ["Innova Crysta", "7"], ["Tata Winger", "12"], ["Mini coach", "20"], ["Coach", "32 / 42"]];
    return [W, H, page(W, H, `
      <div class="shade" style="background:radial-gradient(circle at 80% 0%,rgba(245,179,1,.25),transparent 55%),var(--navy)"></div>
      <div class="abs" style="left:${u * 6}px;right:${u * 6}px;top:${u * 7}px">
        <div class="script" style="font-size:${u * 5.4}px">Explore · Travel · Relax</div>
        <div class="h" style="font-size:${u * 10.5}px;margin-top:${u * 2}px">1 to 42 seats.<br><span class="gold">One local call.</span></div>
        <div style="margin-top:${u * 4}px;display:grid;grid-template-columns:1fr 1fr;gap:${u * 1.6}px">
          ${rows.map(([n, s]) => `<div style="display:flex;justify-content:space-between;align-items:baseline;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:${u * 2.4}px;padding:${u * 1.9}px ${u * 3}px"><span style="font-size:${u * 3.4}px;font-weight:600">${n}</span><span style="font-size:${u * 4.4}px;font-weight:800" class="gold">${s}</span></div>`).join("")}
        </div>
      </div>
      <img class="abs" src="${A.cab}" style="right:${u * 6}px;bottom:${u * 17}px;width:${u * 66}px;border-radius:${u * 3.5}px;box-shadow:0 ${u * 2}px ${u * 6}px rgba(0,0,0,.45)">
      ${footer(u)}`)];
  },
  "ig-feed-sightseeing": () => {
    const W = 1080, H = 1350, u = W / 100;
    const stops = ["Tiger Point", "Lion's Point", "Bhushi Dam", "Karla Caves", "Lohagad Fort", "Pawna Lake"];
    return [W, H, page(W, H, `
      <img class="bg" src="${A.hills}">
      <div class="shade" style="background:linear-gradient(180deg,rgba(7,15,43,.85),rgba(7,15,43,.1) 45%,rgba(7,15,43,.92))"></div>
      <div class="abs" style="left:${u * 6}px;right:${u * 6}px;top:${u * 7}px">
        <div class="script" style="font-size:${u * 5.4}px">Explore · Travel · Relax</div>
        <div class="h" style="font-size:${u * 10}px;margin-top:${u * 2}px">Lonavala sightseeing,<br>with a local driver.</div>
      </div>
      <div class="abs" style="left:${u * 6}px;right:${u * 6}px;bottom:${u * 21}px;display:flex;flex-wrap:wrap;gap:${u * 1.6}px">
        ${stops.map((s) => `<span class="pill chip">${s}</span>`).join("")}
      </div>
      ${footer(u)}`)];
  },
  // Instagram / Facebook story & reel cover 9:16
  "ig-story-local-cab": (named = true) => {
    const W = 1080, H = 1920, u = W / 100;
    return [W, H, page(W, H, `
      <img class="bg" src="${A.hills}">
      <div class="shade" style="background:linear-gradient(180deg,rgba(7,15,43,.93) 0%,rgba(7,15,43,.5) 40%,rgba(7,15,43,.25) 58%,rgba(7,15,43,.96) 100%)"></div>
      <div class="abs" style="left:${u * 7}px;right:${u * 7}px;top:${u * 20}px">
        <div class="pill" style="background:var(--gold-l);color:var(--navy-d);padding:${u * 1.6}px ${u * 3.4}px;font-size:${u * 3.4}px">Visiting Lonavala?</div>
        <div class="h" style="font-size:${u * 9.4}px;margin-top:${u * 4}px">${appLine(named)} can't pick you up here.</div>
        <div class="h gold" style="font-size:${u * 9.4}px;margin-top:${u * 2}px">We can.</div>
      </div>
      <img class="abs" src="${A.cab}" style="left:${u * 4}px;width:${u * 92}px;top:${u * 74}px;border-radius:${u * 4}px;box-shadow:0 ${u * 3}px ${u * 8}px rgba(0,0,0,.5)">
      <div class="abs" style="left:${u * 7}px;right:${u * 7}px;bottom:${u * 13}px;text-align:center">
        <img src="${A.wordLight}" style="height:${u * 14}px">
        <div style="margin-top:${u * 4}px"><span class="pill wa" style="font-size:${u * 4.2}px">${waIcon}${hasPhone ? phoneDisplay : "WhatsApp to book"}</span></div>
        <div style="margin-top:${u * 3}px;font-size:${u * 3.2}px;opacity:.8">${domain}</div>
        <div style="margin-top:${u * 3}px">${poweredBy(u * 2.6)}</div>
      </div>`)];
  },
  // YouTube
  "yt-thumbnail": (named = true) => {
    const W = 1280, H = 720, u = H / 100;
    return [W, H, page(W, H, `
      <div class="shade" style="background:linear-gradient(110deg,var(--navy-d) 0 52%,transparent 52%),url('${A.hills}') center/cover"></div>
      <img class="abs" src="${A.cab}" style="right:${u * 3}px;bottom:${u * 8}px;width:${u * 88}px;border-radius:${u * 3}px;box-shadow:0 ${u * 3}px ${u * 8}px rgba(0,0,0,.55)">
      <div class="abs" style="left:${u * 7}px;top:${u * 8}px;width:${u * 78}px">
        <div class="h" style="font-size:${u * 12}px">${named ? "No Ola or Uber in Lonavala?" : "No app cabs in Lonavala?"}</div>
        <div class="h gold" style="font-size:${u * 8}px;margin-top:${u * 3}px">Here's how to<br>get a cab.</div>
        <img src="${A.wordLight}" style="height:${u * 16}px;margin-top:${u * 7}px">
      </div>`)];
  },
  "yt-channel-banner": () => {
    // 2560×1440; text kept inside the 1546×423 safe area YouTube shows on every device.
    const W = 2560, H = 1440;
    return [W, H, page(W, H, `
      <img class="bg" src="${A.hills}">
      <div class="shade" style="background:linear-gradient(90deg,rgba(7,15,43,.95) 30%,rgba(7,15,43,.55) 70%,rgba(7,15,43,.35))"></div>
      <div class="abs" style="left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;justify-content:space-between;gap:60px">
        <img src="${A.wordLight}" style="height:260px">
        <div style="text-align:right;flex:1">
          <div class="script" style="font-size:58px">Explore · Travel · Relax</div>
          <div class="h" style="font-size:72px;margin-top:10px;white-space:nowrap">Your trusted taxi in Lonavala</div>
          <div style="font-size:34px;margin-top:18px;opacity:.85;font-weight:600;white-space:nowrap">Sightseeing · Airport transfers · Outstation · Group buses</div>
          <div style="margin-top:22px">${poweredBy(30)}</div>
        </div>
      </div>`)];
  },
};

// ── Video (15 s, 30 fps): one template that adapts to 9:16 and 16:9 ────
const video = (W, H, named = true) => {
  const tall = H > W;
  const u = Math.min(W, H) / 100;
  const k = (name, from, to, delay, dur = 0.8) => `animation:${name} ${dur}s cubic-bezier(.2,.8,.2,1) ${delay}s both`;
  const anim = `
    @keyframes up{from{opacity:0;transform:translateY(${u * 6}px)}to{opacity:1;transform:none}}
    @keyframes fade{from{opacity:0}to{opacity:1}}
    @keyframes out{to{opacity:0}}
    @keyframes zoom{from{transform:scale(1.18)}to{transform:scale(1)}}
    @keyframes slide{from{opacity:0;transform:translateX(${u * 40}px)}to{opacity:1;transform:none}}
    @keyframes pop{0%{opacity:0;transform:scale(.8)}60%{transform:scale(1.05)}100%{opacity:1;transform:none}}
    .scene{position:absolute;inset:0}
    .center{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 ${u * 8}px}`;
  const big = tall ? 11.5 : 12;
  return page(W, H, `
    <!-- 1 · 0–3.2 s: the hook -->
    <div class="scene" style="${k("out", 0, 0, 3.0, 0.4)}">
      <img class="bg" src="${A.hills}" style="animation:zoom 3.4s linear 0s both">
      <div class="shade" style="background:linear-gradient(180deg,rgba(7,15,43,.75),rgba(7,15,43,.2) 50%,rgba(7,15,43,.85))"></div>
      <div class="center" style="${tall ? "" : "align-items:flex-start"}">
        <div class="script" style="font-size:${u * 7}px;${k("up", 0, 0, 0.2)}">Lonavala weekend?</div>
        <div class="h" style="font-size:${u * big}px;margin-top:${u * 2}px;${k("up", 0, 0, 0.7)}">Heading back<br>to Mumbai or Pune?</div>
      </div>
    </div>
    <!-- 2 · 3.2–6.6 s: the problem -->
    <div class="scene" style="background:var(--navy-d);${k("fade", 0, 0, 3.1, 0.3)};animation-name:fade,out;animation-duration:.3s,.4s;animation-delay:3.1s,6.4s;animation-fill-mode:both,forwards">
      <div class="center">
        <div class="pill" style="align-self:flex-start;background:#d93a3a;padding:${u * 1.4}px ${u * 3}px;font-size:${u * 3.2}px;${k("pop", 0, 0, 3.3, 0.5)}">Heads up</div>
        <div class="h" style="font-size:${u * big}px;margin-top:${u * 4}px;${k("up", 0, 0, 3.6)}">${appLine(named)}</div>
        <div class="h" style="font-size:${u * big}px;color:#ffb4b4;${k("up", 0, 0, 4.2)}">can't pick you up in Lonavala.</div>
      </div>
    </div>
    <!-- 3 · 6.6–10.6 s: the answer -->
    <div class="scene" style="background:linear-gradient(180deg,#eaf3ff,#fff 60%);color:var(--navy-d);animation-name:fade,out;animation-duration:.3s,.4s;animation-delay:6.5s,10.4s;animation-fill-mode:both,forwards">
      <div class="abs" style="left:${u * 8}px;right:${tall ? u * 8 : W * 0.5}px;top:${tall ? u * 26 : u * 12}px">
        <div class="h" style="font-size:${u * big}px;${k("up", 0, 0, 6.8)}">Book a local<br><span style="color:var(--gold)">Nandu cab.</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:${u * 1.5}px;margin-top:${u * 4}px;${k("up", 0, 0, 8.4)}">
          ${["Sightseeing", "Airport drops", "Outstation", "Group buses"].map((c) => `<span class="pill" style="background:var(--navy);color:#fff;padding:${u * 1.3}px ${u * 2.8}px;font-size:${u * 3}px">${c}</span>`).join("")}
        </div>
      </div>
      <img class="abs" src="${A.cab}" style="${tall ? `left:${u * 4}px;width:${u * 92}px;bottom:${u * 30}px` : `right:${u * 6}px;width:${u * 82}px;bottom:${u * 14}px`};border-radius:${u * 3}px;box-shadow:0 ${u * 3}px ${u * 8}px rgba(11,26,69,.35);${k("slide", 0, 0, 7.4, 1)}">
    </div>
    <!-- 4 · 10.6–15 s: call to action -->
    <div class="scene" style="background:radial-gradient(circle at 50% 30%,#13286b,var(--navy-d) 70%);animation:fade .4s ease 10.5s both">
      <div class="center" style="align-items:center;text-align:center">
        <img src="${A.wordLight}" style="height:${u * (tall ? 22 : 26)}px;${k("pop", 0, 0, 10.8, 0.7)}">
        <div class="h" style="font-size:${u * (tall ? 8 : 7)}px;margin-top:${u * 4}px;${k("up", 0, 0, 11.5)}">1 to 42 seats. Local drivers.</div>
        <div style="margin-top:${u * 5}px;${k("pop", 0, 0, 12.3, 0.6)}"><span class="pill wa" style="font-size:${u * 4.4}px">${waIcon}${hasPhone ? phoneDisplay : "WhatsApp for a fare"}</span></div>
        <div style="margin-top:${u * 3}px;font-size:${u * 3.4}px;opacity:.8;${k("up", 0, 0, 12.8)}">${domain}</div>
        <div style="margin-top:${u * 4}px;${k("up", 0, 0, 13.2)}">${poweredBy(u * 2.6)}</div>
      </div>
    </div>`, anim);
};

// ── Promo film (30 s): the brand story, 9:16 and 16:9 ──────────────────
const ico = (d, size) =>
  `<svg viewBox="0 0 24 24" style="width:${size}px;height:${size}px" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  car: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3h-3v-1.5M6 17.5V19H3"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
  plane: '<path d="M10.5 13.5 3 11l1.5-1.5 8 1L17 6c1-1 2.5-1.5 3-1s0 2-1 3l-4.5 4.5 1 8L14 21l-2.5-7.5L8 17v2.5L6.5 21 5 17.5 1.5 16 3 14.5h2.5z"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 18v2.5M16 18v2.5"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
};

const PROMO_SECONDS = 30;
const promo = (W, H, named = true) => {
  const tall = H > W;
  const u = Math.min(W, H) / 100;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const a = (name, delay, dur = 0.8, timing = ease) => `animation:${name} ${dur}s ${timing} ${delay}s both`;
  // A scene fades in at `from` and out at `to` (the last one never leaves).
  const scene = (from, to, style, body) =>
    `<div class="scene" style="${style};animation-name:fade${to ? ",out" : ""};animation-duration:.35s${to ? ",.35s" : ""};animation-delay:${from}s${to ? `,${to - 0.35}s` : ""};animation-fill-mode:both${to ? ",forwards" : ""};animation-timing-function:ease">${body}</div>`;
  const pad = tall ? u * 8 : u * 9;
  const H1 = tall ? 12.5 : 11;

  const stops = ["Tiger Point", "Lion's Point", "Bhushi Dam", "Karla Caves", "Lohagad Fort", "Pawna Lake"];
  const fleet = [["Sedan", 4], ["Ertiga", 6], ["Innova Crysta", 7], ["Tata Winger", 12], ["Mini coach", 20], ["Coach", 42, "32 / 42"]];
  const services = [["car", "Local taxi"], ["plane", "Airport transfers"], ["camera", "Sightseeing tours"], ["route", "Outstation trips"]];

  const css = `
    @keyframes up{from{opacity:0;transform:translateY(${u * 7}px)}to{opacity:1;transform:none}}
    @keyframes fade{from{opacity:0}to{opacity:1}}
    @keyframes out{to{opacity:0}}
    @keyframes kb1{from{transform:scale(1.22) translate(2%,2%)}to{transform:scale(1.04) translate(0,0)}}
    @keyframes kb2{from{transform:scale(1.1) translateX(-4%)}to{transform:scale(1.18) translateX(4%)}}
    @keyframes kb3{from{transform:scale(1.02)}to{transform:scale(1.12)}}
    @keyframes slideL{from{opacity:0;transform:translateX(${u * 60}px)}to{opacity:1;transform:none}}
    @keyframes pop{0%{opacity:0;transform:scale(.7)}60%{opacity:1;transform:scale(1.06)}100%{opacity:1;transform:none}}
    @keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
    @keyframes rise{from{opacity:0;transform:translateY(${u * 3}px) scale(.96)}to{opacity:1;transform:none}}
    @keyframes strike{from{width:0}to{width:100%}}
    @keyframes shine{from{transform:translateX(-120%) skewX(-20deg)}to{transform:translateX(320%) skewX(-20deg)}}
    @keyframes road{from{background-position:0 0}to{background-position:-${u * 40}px 0}}
    .scene{position:absolute;inset:0;overflow:hidden}
    .wrap{position:absolute;left:${pad}px;right:${pad}px}
    .k{font-weight:800;letter-spacing:-.04em;line-height:.98}
    .tag{display:inline-flex;align-items:center;gap:${u * 1.2}px;border-radius:999px;font-weight:700;padding:${u * 1.3}px ${u * 2.8}px;font-size:${u * 3}px}
    .ring{display:grid;place-items:center;border-radius:50%;background:var(--navy);color:#fff;box-shadow:0 0 0 ${u * 0.7}px var(--gold-l)}
  `;

  const hills = (kb, extra = "") => `<img class="bg" src="${A.hills}" style="animation:${kb} 5s linear both;${extra}">`;

  const body = [
    // 1 · 0–4 s · Place
    scene(0, 4, "", `
      ${hills("kb1")}
      <div class="shade" style="background:linear-gradient(180deg,rgba(7,15,43,.55),rgba(7,15,43,.1) 45%,rgba(7,15,43,.88))"></div>
      <div class="wrap" style="bottom:${tall ? u * 30 : u * 12}px">
        <div class="script" style="font-size:${u * (tall ? 9 : 8)}px;${a("up", 0.2)}">Lonavala</div>
        ${["Hills.", "Lakes.", "Forts."].map((w, i) => `<div class="k" style="font-size:${u * (tall ? 16 : 14)}px;${a("up", 0.8 + i * 0.45)}">${w}</div>`).join("")}
      </div>`),

    // 2 · 4–8 s · Sightseeing
    scene(4, 8, "", `
      ${hills("kb2", "filter:saturate(1.15)")}
      <div class="shade" style="background:linear-gradient(${tall ? "180deg" : "90deg"},rgba(7,15,43,.92) ${tall ? "0%" : "25%"},rgba(7,15,43,.35) ${tall ? "55%" : "70%"},rgba(7,15,43,.7))"></div>
      <div class="wrap" style="top:${tall ? u * 22 : u * 14}px;${tall ? "" : `right:${W * 0.42}px`}">
        <div class="tag" style="background:var(--gold-l);color:var(--navy-d);${a("pop", 4.2, 0.5)}">Sightseeing tours</div>
        <div class="k" style="font-size:${u * H1 * 0.8}px;margin-top:${u * 3.5}px;${a("up", 4.4)}">Every viewpoint.<br><span class="gold">One local driver.</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:${u * 1.6}px;margin-top:${u * 5}px">
          ${stops.map((st, i) => `<span class="pill chip" style="font-size:${u * 3.1}px;${a("pop", 5.2 + i * 0.18, 0.5)}">${st}</span>`).join("")}
        </div>
      </div>`),

    // 3 · 8–11.5 s · The problem
    scene(8, 11.5, "background:var(--navy-d)", `
      <div class="wrap" style="top:50%;transform:translateY(-50%)">
        <div><span class="tag" style="background:#d93a3a;color:#fff;${a("pop", 8.2, 0.5)}">${ico(ICONS.shield, u * 3.2)}Heads up</span></div>
        <div class="k" style="font-size:${u * H1 * 0.86}px;margin-top:${u * 5}px;${a("up", 8.5)}">${appLine(named)}</div>
        <div class="k" style="font-size:${u * H1 * 0.86}px;color:#ffb4b4;margin-top:${u * 1.5}px;${a("up", 9.0)}">can't pick you up<br>in Lonavala.</div>
      </div>`),

    // 4 · 11.5–15.5 s · We can.
    scene(11.5, 15.5, "background:radial-gradient(circle at 70% 20%,#16307a,var(--navy-d) 65%)", `
      <div class="wrap" style="top:${tall ? u * 26 : u * 12}px">
        <div class="k gold" style="font-size:${u * (tall ? 24 : 20)}px;${a("pop", 11.7, 0.7)}">We can.</div>
        <div style="font-size:${u * 4}px;font-weight:600;opacity:.85;margin-top:${u * 2.5}px;${a("up", 12.3)}">Local, permitted cabs. Pickups anywhere in Lonavala.</div>
      </div>
      <div class="abs" style="left:0;right:0;bottom:${tall ? u * 34 : u * 9}px;height:${u * 1}px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 ${u * 6}px,transparent ${u * 6}px ${u * 10}px);animation:road .5s linear infinite;${a("fade", 12.6, 0.4)}"></div>
      <img class="abs" src="${A.cab}" style="${tall ? `left:${u * 4}px;width:${u * 92}px;bottom:${u * 36}px` : `right:${u * 8}px;width:${u * 92}px;bottom:${u * 11}px`};border-radius:${u * 3}px;box-shadow:0 ${u * 3}px ${u * 9}px rgba(0,0,0,.5);${a("slideL", 12.6, 1.1)}">`),

    // 5 · 15.5–20.5 s · Fleet ladder
    scene(15.5, 20.5, "background:#f4f7fc;color:var(--navy-d)", `
      <div class="abs" style="overflow:hidden;${tall ? `left:0;right:0;top:0;height:${u * 62}px` : `right:0;top:0;bottom:0;width:${W * 0.42}px`}"><img src="${A.ertiga}" style="display:block;width:100%;height:100%;object-fit:cover;animation:kb3 5s linear 15.5s both"></div>
      <div class="abs" style="${tall ? `left:0;right:0;top:${u * 40}px;height:${u * 22}px;background:linear-gradient(180deg,transparent,#f4f7fc)` : `top:0;bottom:0;right:${W * 0.42 - u * 18}px;width:${u * 18}px;background:linear-gradient(90deg,#f4f7fc,transparent)`}"></div>
      <div class="wrap" style="${tall ? `top:${u * 64}px` : `top:${u * 12}px;right:${W * 0.42 + u * 8}px`}">
        <div class="tag" style="background:var(--navy);color:#fff;${a("pop", 15.7, 0.5)}">All white cabs · Local drivers</div>
        <div class="k" style="font-size:${u * H1 * 0.82}px;margin-top:${u * 3}px;${a("up", 15.9)}">1 to 42 seats.</div>
        <div style="margin-top:${u * 4}px;display:grid;gap:${u * 2}px">
          ${fleet.map(([n, seats, label], i) => `
            <div style="display:grid;grid-template-columns:${u * (tall ? 30 : 26)}px 1fr ${u * 14}px;align-items:center;gap:${u * 2}px;${a("rise", 16.5 + i * 0.25, 0.6)}">
              <span style="font-size:${u * 3.4}px;font-weight:700">${n}</span>
              <span style="height:${u * 2.4}px;border-radius:999px;background:#dde5f3;overflow:hidden"><span style="display:block;height:100%;width:${Math.max(8, (seats / 42) * 100)}%;border-radius:999px;background:linear-gradient(90deg,var(--gold),var(--gold-l));transform-origin:left;${a("grow", 16.7 + i * 0.25, 0.9)}"></span></span>
              <span style="font-size:${u * 3.8}px;font-weight:800;text-align:right">${label ?? seats}</span>
            </div>`).join("")}
        </div>
      </div>`),

    // 6 · 20.5–24.5 s · Services
    scene(20.5, 24.5, "background:#fff;color:var(--navy-d)", `
      <div class="wrap" style="top:${tall ? u * 26 : u * 12}px;${tall ? "" : "text-align:center"}">
        <div class="script" style="font-size:${u * 6}px;color:var(--gold);${a("up", 20.7)}">Explore · Travel · Relax</div>
        <div class="k" style="font-size:${u * H1 * 0.8}px;margin-top:${u * 2}px;${a("up", 20.9)}">Wherever you're headed.</div>
        <div style="display:grid;grid-template-columns:repeat(${tall ? 2 : 4},1fr);gap:${u * (tall ? 6 : 3)}px ${u * 3}px;margin-top:${u * (tall ? 10 : 7)}px">
          ${services.map(([ic, label], i) => `
            <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:${u * 2.4}px;${a("pop", 21.5 + i * 0.22, 0.6)}">
              <span class="ring" style="width:${u * 17}px;height:${u * 17}px">${ico(ICONS[ic], u * 8)}</span>
              <span style="font-size:${u * 3.6}px;font-weight:700;line-height:1.15">${label}</span>
            </div>`).join("")}
        </div>
        <div style="margin-top:${u * (tall ? 9 : 6)}px;font-size:${u * 3.4}px;font-weight:600;color:#465277;${a("up", 22.6)}">Group buses up to 42 seats · Mumbai &amp; Pune airports</div>
      </div>`),

    // 7 · 24.5–27.8 s · Call to action
    scene(24.5, 27.8, "background:radial-gradient(circle at 50% 28%,#16307a,var(--navy-d) 70%)", `
      <div class="center" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 ${pad}px">
        <img src="${A.wordLight}" style="height:${u * (tall ? 24 : 24)}px;${a("pop", 24.6, 0.7)}">
        <div class="k" style="font-size:${u * (tall ? 7.2 : 6.4)}px;margin-top:${u * 4}px;${a("up", 25.1)}">Book in one WhatsApp message.</div>
        <div style="margin-top:${u * 5}px;position:relative;overflow:hidden;border-radius:999px;${a("pop", 25.6, 0.6)}">
          <span class="pill wa" style="font-size:${u * 4.6}px">${waIcon}${hasPhone ? phoneDisplay : "WhatsApp for a fare"}</span>
          <span class="abs" style="top:0;bottom:0;left:0;width:30%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);animation:shine 1s ease 26.3s both"></span>
        </div>
        <div style="margin-top:${u * 3.5}px;font-size:${u * 3.6}px;font-weight:600;opacity:.85;${a("up", 25.9)}">${domain}</div>
      </div>`),

    // 8 · 27.8–30 s · Powered by Thakur Ventures
    scene(27.8, 0, "background:#fff;color:#55607d", `
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${u * 3}px">
        <div style="font-size:${u * 3.2}px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;${a("up", 28.0, 0.6)}">Powered by</div>
        <div style="position:relative;overflow:hidden;${a("rise", 28.2, 0.9)}">
          <img src="${A.tv}" style="display:block;width:${tall ? u * 78 : u * 82}px">
          <span class="abs" style="top:0;bottom:0;left:0;width:25%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);animation:shine 1.1s ease 28.9s both"></span>
        </div>
        <div style="height:${u * 0.5}px;width:${u * 30}px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform-origin:center;${a("grow", 28.6, 0.8)}"></div>
      </div>`),
  ].join("");
  return page(W, H, body, css);
};

// ── Runner ─────────────────────────────────────────────────────────────
// ── Titles & descriptions for every video (fast; no browser needed) ──
const VIDEOS = [
  { file: "promo-30s-9x16", cut: "promo", shape: "tall", named: true },
  { file: "promo-30s-9x16-generic", cut: "promo", shape: "tall", named: false },
  { file: "promo-30s-16x9", cut: "promo", shape: "wide", named: true },
  { file: "promo-30s-16x9-generic", cut: "promo", shape: "wide", named: false },
  { file: "reel-15s-9x16", cut: "short", shape: "tall", named: true },
  { file: "yt-ad-15s-16x9", cut: "short", shape: "wide", named: true },
];
{
  const all = [];
  for (const v of VIDEOS) {
    const { text, warnings } = videoCopy({ ...v, phone: hasPhone ? phoneDisplay : null, whatsapp: hasPhone ? whatsappDigits : null });
    fs.writeFileSync(path.join(out, `${v.file}.txt`), text);
    all.push(text);
    warnings.forEach((w) => console.warn("! " + w));
  }
  fs.writeFileSync(path.join(out, "VIDEO-COPY.md"),
    "# Video titles & descriptions\n\nGenerated by `npm run ads` from marketing/src/copy.mjs. Edit there, not here.\n\n" +
    all.map((t) => "```text\n" + t + "```").join("\n\n") + "\n");
  console.log("✓", `${VIDEOS.length} video copy files + VIDEO-COPY.md`);
}
if (process.argv[2] === "copy") process.exit(0);

// ── Sound: silent masters live in marketing/.build/silent, finished videos (with audio) in marketing/out ──
const silentDir = path.join(build, "silent");
fs.mkdirSync(silentDir, { recursive: true });
const sounds = soundFinder(path.join(root, "marketing/audio"));
async function finish(name) {
  const v = VIDEOS.find((x) => x.file === name);
  const duration = v.cut === "promo" ? 30 : 15;
  await addSound({ silent: path.join(silentDir, `${name}.mp4`), out: path.join(out, `${name}.mp4`), duration, sheet: CUES[v.cut], sounds });
  console.log("♪", `${name}.mp4 with sound`);
  if (v.shape === "tall") {
    // promo-30s-9x16 → whatsapp-promo-30s.mp4, reel-15s-9x16 → whatsapp-15s.mp4
    const wa = "whatsapp-" + name.replace("-9x16", "").replace("reel-", "");
    await whatsappVersion(path.join(out, `${name}.mp4`), path.join(out, `${wa}.mp4`));
    console.log("✓", `${wa}.mp4`, `${(fs.statSync(path.join(out, `${wa}.mp4`)).size / 1048576).toFixed(1)} MB`);
  }
}
if (process.argv[2] === "sound") {
  // Re-mix only (fast): after swapping a sound in marketing/audio/, no re-render needed.
  for (const v of VIDEOS) {
    if (fs.existsSync(path.join(silentDir, `${v.file}.mp4`))) await finish(v.file);
    else console.warn(`! ${v.file}: no silent master yet, run npm run ads first`);
  }
  console.log("Sounds used:", Object.fromEntries(sounds.used));
  process.exit(0);
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe" });

async function load(name, W, H, html) {
  const file = path.join(build, `${name}.html`);
  fs.writeFileSync(file, html);
  const p = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await p.goto(pathToFileURL(file).href, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  return p;
}

const jobs = [
  ["ig-feed-local-cab", stills["ig-feed-local-cab"](true)],
  ["ig-feed-local-cab-generic", stills["ig-feed-local-cab"](false)],
  ["ig-feed-fleet", stills["ig-feed-fleet"]()],
  ["ig-feed-sightseeing", stills["ig-feed-sightseeing"]()],
  ["ig-story-local-cab", stills["ig-story-local-cab"](true)],
  ["ig-story-local-cab-generic", stills["ig-story-local-cab"](false)],
  ["yt-thumbnail", stills["yt-thumbnail"](true)],
  ["yt-channel-banner", stills["yt-channel-banner"]()],
];
for (const [name, [W, H, html]] of ["all", "stills"].includes(process.argv[2] ?? "all") ? jobs : []) {
  const p = await load(name, W, H, html);
  await p.screenshot({ path: path.join(out, `${name}.png`) });
  await p.close();
  console.log("✓", `${name}.png`, `${W}×${H}`);
}

async function renderVideo(name, W, H, html, seconds, fps = 30) {
  const p = await load(name, W, H, html);
  await p.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium", "-movflags", "+faststart",
    path.join(silentDir, `${name}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = 0; f < fps * seconds; f++) {
    const t = (f / fps) * 1000;
    await p.evaluate((t) => document.getAnimations().forEach((a) => (a.currentTime = t)), t);
    const buf = await p.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on("close", (c) => (c ? j(new Error("ffmpeg " + c)) : r())));
  await p.close();
  console.log("✓", `${name}.mp4`, `${W}×${H}, ${seconds}s`);
  await finish(name);
}

// Quick look without encoding: npm run ads -- frames 1.5 6 13  → marketing/.build/frame-*.png
async function frames(name, W, H, html, times) {
  const p = await load(name, W, H, html);
  await p.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
  for (const s of times) {
    await p.evaluate((t) => document.getAnimations().forEach((a) => (a.currentTime = t)), s * 1000);
    await p.screenshot({ path: path.join(build, `frame-${name}-${s}.png`) });
  }
  await p.close();
}

const mode = process.argv[2] ?? "all";
const promos = [["promo-30s-9x16", 1080, 1920], ["promo-30s-16x9", 1920, 1080]];
if (mode === "frames") {
  const times = process.argv.slice(3).map(Number);
  for (const [name, W, H] of promos) await frames(name, W, H, promo(W, H, true), times);
} else if (mode === "all" || mode === "promo") {
  for (const [name, W, H] of promos) {
    await renderVideo(name, W, H, promo(W, H, true), PROMO_SECONDS);
    await renderVideo(name + "-generic", W, H, promo(W, H, false), PROMO_SECONDS);
  }
  if (mode === "all")
    for (const [name, W, H] of [["reel-15s-9x16", 1080, 1920], ["yt-ad-15s-16x9", 1920, 1080]])
      await renderVideo(name, W, H, video(W, H, true), 15);
}
await browser.close();
