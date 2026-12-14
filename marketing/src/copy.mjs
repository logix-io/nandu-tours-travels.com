// Titles, descriptions and ad text for every video in marketing/out/.
// render.mjs writes one <video>.txt next to each .mp4 plus marketing/out/VIDEO-COPY.md (all of them).
// Each field is checked against the platform's character limit; anything over is reported as a warning.

const site = "https://nandu-tours-travels.com";

const LIMITS = {
  ytTitle: 100, // YouTube shows ~70 in search, keep the hook first
  ytDescription: 5000,
  ytTags: 500, // total characters, comma-separated
  adHeadline: 15, // Google Ads in-stream (video) headline
  adCta: 10, // Google Ads call to action
  adLongHeadline: 90,
  adDescription: 90,
  igCaption: 2200,
  igHashtags: 5, // Instagram allows 5 hashtags per post
  metaPrimary: 125, // Meta ads: shown before "…more"
  metaHeadline: 40,
  metaDescription: 30,
};

const utm = (pagePath, source, medium, campaign, content) =>
  `${site}${pagePath}?utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}&utm_content=${content}`;

/**
 * @param {object} o
 * @param {string} o.file       video file name without extension
 * @param {"promo"|"short"} o.cut   30 s brand promo or 15 s "we can" ad
 * @param {"tall"|"wide"} o.shape
 * @param {boolean} o.named     true = names Ola/Uber, false = "app cabs"
 * @param {string|null} o.phone display phone, or null while it's a placeholder
 * @param {string|null} o.whatsapp WhatsApp number as digits with country code (for wa.me links)
 */
export function videoCopy({ file, cut, shape, named, phone, whatsapp }) {
  const apps = named ? "Ola, Uber and outside cabs" : "App cabs and outside taxis";
  const appsShort = named ? "No Ola or Uber" : "No app cabs";
  const campaign = cut === "promo" ? "promo-30s" : "we-can";
  const landing = cut === "promo" ? "/" : "/ola-uber-lonavala";
  const contact = phone
    ? [`📞 Call: ${phone}`, ...(whatsapp ? [`💬 WhatsApp: https://wa.me/${whatsapp}`] : [`💬 WhatsApp: ${phone}`])].join("\n")
    : `💬 WhatsApp us from the website: ${site}/contact`;
  const ytLink = utm(landing, "youtube", "video", campaign, file);
  const igLink = utm(landing, "instagram", "reel", campaign, file);
  const adLink = utm(landing, "youtube", "paid", campaign, file);
  const metaLink = utm(landing, "meta", "paid", campaign, file);
  // WhatsApp Status uses the light whatsapp-*.mp4 file, so the link names that file.
  const waFile = "whatsapp-" + file.replace("-9x16", "").replace("reel-", "");
  const statusLink = utm(landing, "whatsapp", "status", campaign, waFile);
  const statusLines = [
    named ? "Ola & Uber can't pick you up in Lonavala. We can. 🚕" : "Lonavala's own cab. 🚕 Hills, lakes, forts, one local driver.",
    "Nandu Tours & Travels, powered by Thakur Ventures",
    ...(phone ? [`📞 WhatsApp / Call: ${phone}`] : []),
    `🌐 ${statusLink}`,
  ];
  const statusAlt = [
    "Lonavala ghoomo, gaadi ki tension humari. 🚕",
    "Hills. Lakes. Forts. One local driver. ⛰️",
    "From 1 to 42 seats, we've got your ride. 🚐",
    ...(named ? ["App wali cab nahi milegi, Nandu ki milegi! 😉"] : []),
    "लोणावळा फिरायचंय? नंदू आहे ना! 🚕",
  ];

  const ytTitle =
    cut === "promo"
      ? shape === "tall"
        ? `${appsShort} in Lonavala? Book a local Nandu cab 🚕 #Shorts`
        : `Lonavala Taxi Service: Sightseeing, Airport Transfers & Group Buses | Nandu Tours and Travels`
      : `${appsShort} in Lonavala? Here's how to get a cab`;

  const ytDescription = [
    cut === "promo"
      ? `Hills, lakes and forts, with a local driver who knows every viewpoint. Nandu Tours and Travels is a local, permitted taxi service in Lonavala.`
      : `Heading back to Mumbai or Pune from Lonavala? ${apps} can't pick you up inside Lonavala. We can.`,
    "",
    "🚕 What we do",
    "• Lonavala & Khandala sightseeing: Tiger Point, Lion's Point, Bhushi Dam, Karla Caves, Lohagad Fort, Pawna Lake",
    "• Mumbai & Pune airport transfers",
    "• Outstation trips: Mumbai, Pune, Mahabaleshwar, Shirdi and more",
    "• Group travel: 12 seater Winger van, 20, 32 and 42 seater buses",
    "",
    "🚙 Fleet: Sedan (4) · Ertiga (6) · Innova Crysta (7) · Winger (12) · Mini coach (20) · Coach (32 / 42)",
    "All white cabs with local drivers. Hotel and station pickups anywhere in Lonavala.",
    "",
    contact,
    `🌐 Book online: ${ytLink}`,
    ...(cut === "short" || named ? [`❓ Why app cabs can't pick up here: ${site}/ola-uber-lonavala`] : []),
    "",
    "Powered by Thakur Ventures",
    "",
    "#Lonavala #LonavalaTaxi #Khandala",
  ].join("\n");

  const ytTags = [
    "Lonavala taxi", "taxi in Lonavala", "Lonavala cab", "Lonavala sightseeing", "Lonavala tour",
    "Khandala", "Lonavala to Mumbai taxi", "Lonavala to Pune taxi", "Mumbai airport taxi from Lonavala",
    "Pune airport taxi", "Lonavala bus hire", "12 seater van Lonavala", "Innova Crysta on rent",
    ...(named ? ["Ola Lonavala", "Uber Lonavala"] : []),
    "Nandu Tours and Travels",
  ].join(", ");

  const igCaption = [
    cut === "promo"
      ? "Hills. Lakes. Forts. One local driver. ⛰️🚕"
      : "Lonavala weekend sorted? Don't get stuck on the way back. 🚕",
    "",
    `${apps} can't pick you up in Lonavala. We can.`,
    "",
    "Sightseeing, Mumbai & Pune airport drops, outstation trips and group buses up to 42 seats. All white cabs, local drivers.",
    "",
    phone ? `WhatsApp ${phone} with your pickup, drop, date and group size for a clear fare.` : "WhatsApp us your pickup, drop, date and group size for a clear fare. Link in bio. 🔗",
    "",
    "#Lonavala #LonavalaTaxi #Khandala #MumbaiWeekend #PuneTravel",
  ].join("\n");

  const ads = {
    googleAds: {
      headline: "Lonavala cabs",
      cta: "Book now",
      longHeadline: `${appsShort} in Lonavala? Book a local, permitted Nandu cab.`,
      description: "Sightseeing, airport transfers, outstation trips and buses up to 42 seats.",
      finalUrl: adLink,
    },
    meta: {
      primary: `${apps} can't pick you up in Lonavala. We can. Local drivers, 1 to 42 seats. WhatsApp for a fare.`,
      headline: "Book a local Lonavala cab",
      description: "1 to 42 seats",
      cta: "Send WhatsApp message",
      url: metaLink,
    },
  };

  // ── Checks ──
  const warnings = [];
  const check = (label, text, limit) => {
    if ([...text].length > limit) warnings.push(`${file}: ${label} is ${[...text].length} chars (limit ${limit})`);
  };
  check("YouTube title", ytTitle, LIMITS.ytTitle);
  check("YouTube description", ytDescription, LIMITS.ytDescription);
  check("YouTube tags", ytTags, LIMITS.ytTags);
  check("Google Ads headline", ads.googleAds.headline, LIMITS.adHeadline);
  check("Google Ads CTA", ads.googleAds.cta, LIMITS.adCta);
  check("Google Ads long headline", ads.googleAds.longHeadline, LIMITS.adLongHeadline);
  check("Google Ads description", ads.googleAds.description, LIMITS.adDescription);
  check("Instagram caption", igCaption, LIMITS.igCaption);
  const tags = igCaption.match(/#\w+/g) ?? [];
  if (tags.length > LIMITS.igHashtags) warnings.push(`${file}: ${tags.length} Instagram hashtags (limit ${LIMITS.igHashtags})`);
  check("Meta primary text", ads.meta.primary, LIMITS.metaPrimary);
  check("Meta headline", ads.meta.headline, LIMITS.metaHeadline);
  check("Meta description", ads.meta.description, LIMITS.metaDescription);
  if (!named && /\b(ola|uber)\b/i.test([ytTitle, ytDescription, ytTags, igCaption, JSON.stringify(ads)].join(" ")))
    warnings.push(`${file}: generic version mentions Ola/Uber`);

  const where =
    shape === "tall"
      ? "Instagram Reels, Facebook Reels, YouTube Shorts, Stories (WhatsApp Status: use the whatsapp-*.mp4 version)"
      : "YouTube video and in-stream ad, Facebook feed, website / Google Business Profile";

  const text = `${file}.mp4
${"=".repeat(file.length + 4)}
Use on: ${where}
${named ? "" : 'Generic version: says "app cabs", safe if an ad naming Ola/Uber is rejected.\n'}
── YouTube ${shape === "tall" ? "Shorts " : ""}──────────────────────────
TITLE:
${ytTitle}

DESCRIPTION:
${ytDescription}

TAGS:
${ytTags}

${shape === "tall" ? `── WhatsApp Status (post ${waFile}.mp4) ─────
CAPTION:
${statusLines.join("\n")}

OTHER PUNCHLINES (swap the first line):
${statusAlt.map((l) => "• " + l).join("\n")}

` : ""}── Instagram / Facebook post ────────────────
CAPTION:
${igCaption}

LINK (bio / story link sticker):
${igLink}

── Google Ads (YouTube video ad) ────────────
Headline (≤15):        ${ads.googleAds.headline}
Call to action (≤10):  ${ads.googleAds.cta}
Long headline (≤90):   ${ads.googleAds.longHeadline}
Description (≤90):     ${ads.googleAds.description}
Final URL:             ${ads.googleAds.finalUrl}

── Meta ads (Instagram / Facebook) ──────────
Primary text (≤125):   ${ads.meta.primary}
Headline (≤40):        ${ads.meta.headline}
Description (≤30):     ${ads.meta.description}
Button:                ${ads.meta.cta}
URL:                   ${ads.meta.url}
`;
  return { text, warnings };
}
