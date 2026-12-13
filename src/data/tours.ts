export type Tour = {
  slug: string;
  title: string;
  kicker: string;
  duration: string;
  distance: string;
  bestSeason: string;
  image: string;
  imageAlt: string;
  summary: string;
  stops: { name: string; note: string }[];
  goodToKnow: string[];
  recommended: string[]; // vehicle short names
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

export const tours: Tour[] = [
  {
    slug: "lonavala-khandala-sightseeing-tour",
    title: "Lonavala & Khandala Sightseeing",
    kicker: "The classic full day",
    duration: "8–9 hours",
    distance: "~60 km",
    bestSeason: "All year · magical June–September",
    image: "/images/places/tiger-point-lonavala.webp",
    imageAlt: "Valley view from Tiger Point, Lonavala on a misty day",
    summary:
      "Every view Lonavala is famous for, in one relaxed day. Your driver knows when each point is least crowded and where the vada pav is best.",
    stops: [
      { name: "Tiger Point (Tiger's Leap)", note: "A 650 m drop into the valley, with monsoon waterfalls right beside the road." },
      { name: "Lion's Point", note: "Sweeping ghat views. Come back at sunset if you can." },
      { name: "Bhushi Dam", note: "The famous overflowing steps in the monsoon." },
      { name: "Karla Caves", note: "2,000-year-old Buddhist rock-cut chaitya." },
      { name: "Bhaja Caves", note: "Quieter, older caves with a valley view." },
      { name: "Ryewood Park & Lonavala Lake", note: "Shady and green, an easy stop for kids." },
      { name: "Narayani Dham Temple", note: "Marble temple with beautiful evening lights." },
    ],
    goodToKnow: [
      "Pickup from your hotel, resort, villa or Lonavala station.",
      "Parking and entry fees are paid at each spot.",
      "In peak monsoon weekends we start early to beat the Bhushi Dam traffic.",
    ],
    recommended: ["Swift Dzire", "Ertiga", "Innova Crysta", "Winger 12"],
    seoTitle: "Lonavala Sightseeing Tour by Car | Full Day Khandala Tour",
    seoDescription:
      "Full day Lonavala & Khandala sightseeing by private cab: Tiger Point, Lion's Point, Bhushi Dam, Karla & Bhaja Caves. Hotel pickup. Book on WhatsApp.",
    keywords: ["lonavala sightseeing", "lonavala local sightseeing taxi", "khandala tour package", "lonavala tour by car"],
  },
  {
    slug: "lonavala-monsoon-waterfalls-tour",
    title: "Monsoon Waterfalls Drive",
    kicker: "June to September only",
    duration: "6–7 hours",
    distance: "~50 km",
    bestSeason: "June–September",
    image: "/images/places/lonavala-waterfall.webp",
    imageAlt: "Monsoon waterfall cascading over rocks near Lonavala",
    summary:
      "When the Sahyadris turn emerald and every cliff becomes a waterfall. A drive through clouds, built around the monsoon's best spots.",
    stops: [
      { name: "Kune Falls", note: "One of India's tallest waterfalls, seen from the Khandala ghat." },
      { name: "Tiger Point waterfall", note: "Stand under the spray right next to the road." },
      { name: "Bhushi Dam", note: "Sit on the overflowing steps." },
      { name: "Lonavala Lake", note: "Brimming in the rains, beautiful in the mist." },
      { name: "Rajmachi Point, Khandala", note: "Views of the Rajmachi forts and the old railway ghat." },
    ],
    goodToKnow: [
      "Carry a change of clothes and a waterproof bag for phones.",
      "We avoid closed or unsafe spots based on daily local advisories.",
    ],
    recommended: ["Ertiga", "Innova Crysta", "Winger 12"],
    seoTitle: "Lonavala Monsoon Tour | Waterfalls & Bhushi Dam by Cab",
    seoDescription:
      "Private monsoon waterfall tour in Lonavala: Kune Falls, Tiger Point, Bhushi Dam, Rajmachi Point. Local driver, hotel pickup. Book on WhatsApp.",
    keywords: ["lonavala monsoon tour", "bhushi dam taxi", "lonavala waterfalls", "kune falls lonavala"],
  },
  {
    slug: "lohagad-visapur-karla-caves-tour",
    title: "Forts & Caves of Maval",
    kicker: "History on the hilltops",
    duration: "8 hours",
    distance: "~45 km",
    bestSeason: "October–February for treks; monsoon for views",
    image: "/images/places/lohagad-fort.webp",
    imageAlt: "Stone bastions of Lohagad Fort near Lonavala",
    summary:
      "Climb the Maratha strongholds and ancient Buddhist caves around Malavli. We drop you at the base, wait, and have cold water ready when you're back.",
    stops: [
      { name: "Lohagad Fort", note: "Famous for its 'Vinchu Kata' (scorpion's tail) ridge." },
      { name: "Visapur Fort", note: "Lohagad's larger, wilder twin." },
      { name: "Bhaja Caves", note: "On the way, at the foot of the hills." },
      { name: "Karla Caves & Ekvira Devi", note: "The great chaitya hall and the hilltop temple." },
    ],
    goodToKnow: ["Good shoes recommended. Lohagad has ~500 steps.", "Driver waits at the base while you climb."],
    recommended: ["Swift Dzire", "Ertiga", "Innova Crysta", "Winger 12"],
    seoTitle: "Lohagad Fort & Karla Caves Tour from Lonavala by Cab",
    seoDescription:
      "Day trip from Lonavala to Lohagad Fort, Visapur, Bhaja & Karla Caves by private car. Driver waits at the base. Book on WhatsApp.",
    keywords: ["lohagad fort taxi", "karla caves lonavala", "lonavala fort tour"],
  },
  {
    slug: "pawna-lake-camping-transfer",
    title: "Pawna Lake Sunset & Camping",
    kicker: "Stars over the water",
    duration: "One-way or return",
    distance: "~30 km",
    bestSeason: "October–May",
    image: "/images/places/pawna-lake-camping.webp",
    imageAlt: "Tents on the shore of Pawna Lake near Lonavala",
    summary:
      "Lakeside tents, a bonfire and a sky full of stars. We handle the drive from Lonavala, Pune or Mumbai and pick you up the next morning.",
    stops: [
      { name: "Pawna Lake", note: "The campsites line the lake's quieter northern shore." },
      { name: "Tikona & Tung forts", note: "Twin silhouettes across the lake at sunset." },
      { name: "Lohagad viewpoint", note: "A short detour for the classic lake panorama." },
    ],
    goodToKnow: ["Ideal for groups of friends. Wingers and coaches welcome.", "Return pickup timing is planned with your campsite."],
    recommended: ["Ertiga", "Innova Crysta", "Winger 12", "Coach 20"],
    seoTitle: "Pawna Lake Taxi from Lonavala, Pune & Mumbai | Camping Transfer",
    seoDescription:
      "Book a cab to Pawna Lake camping from Lonavala, Pune or Mumbai. Cars, 12 seater Winger and buses for groups. Return pickup included on request.",
    keywords: ["pawna lake taxi", "pawna lake camping pickup", "lonavala to pawna lake cab"],
  },
  {
    slug: "matheran-day-trip-from-lonavala",
    title: "Matheran Day Trip",
    kicker: "Asia's car-free hill station",
    duration: "10 hours",
    distance: "~80 km each way",
    bestSeason: "October–May",
    image: "/images/places/matheran.webp",
    imageAlt: "Clouds rolling over the hills of Matheran",
    summary:
      "Down the ghats to Neral, then up to Dasturi Naka, where the cars stop and the red-earth trails, horses and toy train take over.",
    stops: [
      { name: "Dasturi Naka", note: "Vehicle point. Walk, ride a horse or take a hand-rickshaw." },
      { name: "Echo Point & Louisa Point", note: "The most famous of Matheran's 38 viewpoints." },
      { name: "Charlotte Lake", note: "A quiet lake shaded by forest." },
    ],
    goodToKnow: ["Vehicles are not allowed beyond Dasturi Naka.", "Toy train timings vary by season."],
    recommended: ["Swift Dzire", "Ertiga", "Innova Crysta"],
    seoTitle: "Lonavala to Matheran Taxi | Matheran Day Trip by Car",
    seoDescription:
      "Day trip from Lonavala to Matheran by private cab with driver. Drop at Dasturi Naka, wait and return. Book on WhatsApp.",
    keywords: ["lonavala to matheran taxi", "matheran day trip", "matheran cab"],
  },
  {
    slug: "mumbai-darshan-from-lonavala",
    title: "Mumbai Darshan",
    kicker: "The city in a day",
    duration: "12–14 hours",
    distance: "~210 km round trip",
    bestSeason: "October–March",
    image: "/images/places/gateway-of-india-mumbai.webp",
    imageAlt: "The Gateway of India in Mumbai",
    summary:
      "The Gateway, Marine Drive at sunset and Siddhivinayak, with a driver who knows Mumbai traffic. Leave Lonavala early, be back by night.",
    stops: [
      { name: "Gateway of India & Colaba", note: "Plus a ferry to Elephanta Caves if time allows." },
      { name: "Siddhivinayak Temple", note: "Mumbai's most loved Ganesh temple." },
      { name: "Haji Ali Dargah", note: "The shrine reached by a sea causeway." },
      { name: "Marine Drive", note: "The Queen's Necklace at dusk." },
      { name: "Bandra–Worli Sea Link", note: "A drive across the bay." },
    ],
    goodToKnow: ["Expressway & sea link tolls extra.", "Best on weekdays to avoid crowds at temples."],
    recommended: ["Swift Dzire", "Innova Crysta", "Winger 12", "Coach 32"],
    seoTitle: "Mumbai Darshan from Lonavala by Car | Mumbai City Tour",
    seoDescription:
      "Full day Mumbai darshan from Lonavala: Gateway of India, Siddhivinayak, Haji Ali, Marine Drive. Private car or bus for groups. Book on WhatsApp.",
    keywords: ["mumbai darshan from lonavala", "lonavala to mumbai sightseeing", "mumbai city tour by car"],
  },
  {
    slug: "pune-heritage-tour-from-lonavala",
    title: "Pune Heritage Tour",
    kicker: "Peshwas, palaces & Ganpati",
    duration: "10 hours",
    distance: "~140 km round trip",
    bestSeason: "All year",
    image: "/images/places/shaniwar-wada-pune.webp",
    imageAlt: "Shaniwar Wada in Pune illuminated at night",
    summary:
      "Pune's living history in one day: the Peshwa fort, the Aga Khan Palace where Gandhi was held, and Dagdusheth Ganpati.",
    stops: [
      { name: "Shaniwar Wada", note: "Seat of the Peshwas, with an evening light show." },
      { name: "Aga Khan Palace", note: "Gandhi memorial and gardens." },
      { name: "Shrimant Dagdusheth Ganpati", note: "Pune's most famous Ganesh temple." },
      { name: "Sinhagad Fort", note: "Optional add-on for the views and pithla-bhakri." },
    ],
    goodToKnow: ["Monuments are closed on some weekdays, so we plan around it."],
    recommended: ["Swift Dzire", "Ertiga", "Innova Crysta", "Winger 12"],
    seoTitle: "Pune Sightseeing Tour from Lonavala | Private Cab",
    seoDescription:
      "Pune heritage day tour from Lonavala: Shaniwar Wada, Aga Khan Palace, Dagdusheth Ganpati, Sinhagad. Private car with driver. Book on WhatsApp.",
    keywords: ["pune sightseeing from lonavala", "lonavala to pune taxi", "pune city tour cab"],
  },
];

export function getTour(slug: string) {
  return tours.find((t) => t.slug === slug);
}
