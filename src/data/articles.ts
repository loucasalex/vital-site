import type { CategorySlug } from "./categories";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "callout"; text: string }
  | { type: "quote"; text: string; cite?: string };

export type Article = {
  slug: string;
  title: string;
  category: CategorySlug;
  excerpt: string;
  description: string;
  author: string;
  publishedAt: string;
  readTime: string;
  featured: boolean;
  cover: string;
  image: string;
  imageAlt: string;
  content: ContentBlock[];
};

export const ARTICLES: Article[] = [
  {
    slug: "zone-2-training-practical-guide",
    title: "Zone 2 training: a practical guide for busy people.",
    category: "training",
    excerpt:
      "What Zone 2 actually is, how to find your range without a lab, and how to fit it into a working week.",
    description:
      "A practical, jargon-free guide to Zone 2 training. Learn what it is, how to find your range with or without a heart rate monitor, and how to fit two or three sessions into a normal working week.",
    author: "The Vital team",
    publishedAt: "2026-05-10",
    readTime: "12 min read",
    featured: true,
    cover:
      "radial-gradient(120% 80% at 0% 0%, #1d3a2e 0%, transparent 60%), radial-gradient(120% 80% at 100% 100%, #0a1612 0%, transparent 60%), linear-gradient(135deg, #0f1f1a 0%, #050707 100%)",
    image: "/articles/training-zone2.jpg",
    imageAlt:
      "A solitary runner on an empty road at dawn, with fog rolling across distant hills.",
    content: [
      {
        type: "paragraph",
        text: "If you have spent any time on the health corner of the internet recently, you have heard about Zone 2. It is the slow, conversational training that endurance athletes have built their careers on, repackaged for everyone else. The pitch is real, but the implementation is where most people fall over.",
      },
      {
        type: "paragraph",
        text: "This guide skips the lab talk and walks through what Zone 2 is, why it matters even if you are not training for anything, how to find your range without specialist equipment, and how to fit it into an actual working week.",
      },
      { type: "heading", level: 2, text: "What Zone 2 actually is" },
      {
        type: "paragraph",
        text: "Zone 2 is a low-to-moderate effort that sits just below your first ventilatory threshold. In plain English, it is the pace at which you can still hold a full conversation, but you would rather not sing. Heart rate sits roughly around 60 to 70 percent of your maximum.",
      },
      {
        type: "paragraph",
        text: "At this intensity, your body is primarily using fat for fuel and your slow-twitch muscle fibres are doing most of the work. The training adaptation is structural. You build mitochondrial density, capillary networks and the metabolic flexibility that underpins everything else, from your one-rep max to how you feel walking up stairs at sixty.",
      },
      { type: "heading", level: 2, text: "Why it matters if you do not race" },
      {
        type: "paragraph",
        text: "Zone 2 is not just for endurance athletes. Aerobic base work improves resting heart rate, blood pressure, insulin sensitivity and how quickly you recover from anything stressful, including hard gym sessions, illness and a bad night of sleep.",
      },
      {
        type: "paragraph",
        text: "If you train hard in the gym and do nothing else, you tend to plateau and feel beaten up. Adding two to three Zone 2 sessions a week is one of the most reliable ways to feel and perform better without adding more intensity.",
      },
      { type: "heading", level: 2, text: "How to find your Zone 2 range" },
      {
        type: "paragraph",
        text: "You do not need a lactate meter. You need one of the following, in order of accuracy:",
      },
      {
        type: "ordered-list",
        items: [
          "The talk test. You should be able to speak a full sentence comfortably. If you can sing, push harder. If you can only get three words out, you are above Zone 2.",
          "A heart rate strap. Aim for roughly 180 minus your age, plus or minus a few beats. This is rough but useful.",
          "Nasal breathing. If you can breathe only through your nose for the whole session, you are almost certainly in Zone 2.",
        ],
      },
      {
        type: "callout",
        text: "The most common mistake is going too hard. Real Zone 2 feels frustratingly easy for the first ten minutes. Trust the pace.",
      },
      { type: "heading", level: 2, text: "How to fit it into a real week" },
      {
        type: "paragraph",
        text: "The minimum effective dose is two sessions of 30 to 45 minutes per week. The shape they take matters less than the consistency. Walking briskly on an incline, easy cycling, the rowing machine at a slow steady pace, swimming, or an easy jog all qualify.",
      },
      { type: "heading", level: 3, text: "A starter template" },
      {
        type: "list",
        items: [
          "Tuesday: 40 minutes easy bike or brisk walk before or after work.",
          "Thursday: 30 minutes on the rower or stair climber at conversational pace.",
          "Saturday or Sunday: 60 to 75 minutes outside. Long walk, easy ride, or steady jog.",
        ],
      },
      {
        type: "paragraph",
        text: "If you can layer Zone 2 onto something you already do, like a commute or a dog walk, do that. Habits stick when they are attached to the rest of life.",
      },
      { type: "heading", level: 2, text: "What to watch out for" },
      {
        type: "list",
        items: [
          "Drift. Effort creeps up as you get fitter. Re-check the talk test every few weeks.",
          "Hills. Heart rate spikes on climbs even when effort feels easy. Slow down or shorten your stride.",
          "Heat and stress. Both raise heart rate at the same effort. Adjust by feel, not just the number on your watch.",
        ],
      },
      { type: "heading", level: 2, text: "The honest bottom line" },
      {
        type: "paragraph",
        text: "Zone 2 is not a hack. It is the slow, boring, unfashionable foundation that makes every other thing you do work better. Two or three sessions a week, kept genuinely easy, will outperform almost any other intervention for general health and longevity within three months. The hard part is the discipline to keep it slow.",
      },
    ],
  },
  {
    slug: "how-to-improve-sleep-quality",
    title: "How to actually improve your sleep quality.",
    category: "recovery",
    excerpt:
      "The small, repeatable habits that fix sleep, without supplements, gadgets or 4 a.m. wake-ups.",
    description:
      "A practical, no-hype guide to sleeping better. The five habits that move the needle, the wind-down routine that works, and the things you can stop worrying about.",
    author: "The Vital team",
    publishedAt: "2026-05-03",
    readTime: "8 min read",
    featured: false,
    cover:
      "radial-gradient(100% 70% at 100% 0%, #2a1f3d 0%, transparent 60%), linear-gradient(160deg, #1a1326 0%, #07050a 100%)",
    image: "/articles/recovery-sleep.jpg",
    imageAlt:
      "A minimalist unmade bed in deep blue moonlight, with rumpled sheets and a single shaft of soft window light.",
    content: [
      {
        type: "paragraph",
        text: "Most sleep advice online is either obvious or oversold. You do not need a stack of supplements, a thousand-dollar tracker or a glacier-cooled mattress to sleep better. You need a handful of habits, kept simple and kept up.",
      },
      {
        type: "paragraph",
        text: "Here is what actually moves the needle, what to do about it tonight, and what you can stop worrying about.",
      },
      { type: "heading", level: 2, text: "The five things that matter" },
      { type: "heading", level: 3, text: "1. Regular timing" },
      {
        type: "paragraph",
        text: "Your circadian system runs on rhythm, not duration. Going to bed and getting up within a 30 to 60 minute window every day, including weekends, is the single most powerful thing you can change. If you only do one thing on this list, do this one.",
      },
      { type: "heading", level: 3, text: "2. Morning light" },
      {
        type: "paragraph",
        text: "Ten to twenty minutes of outdoor light within an hour of waking sets your clock for the day. On bright days, less time is needed. On overcast days, more. A window will not do, the dose is much smaller than outdoors.",
      },
      { type: "heading", level: 3, text: "3. Evening light hygiene" },
      {
        type: "paragraph",
        text: "Bright overhead light in the last hour before bed delays melatonin and pushes your body clock later. Dim the lights from sunset. Lamps are better than ceiling lights. Screens are fine in a dim room. The problem is not blue light specifically, it is total light intensity.",
      },
      { type: "heading", level: 3, text: "4. Temperature" },
      {
        type: "paragraph",
        text: "Core body temperature has to drop slightly for you to fall and stay asleep. A bedroom around 18 to 19 degrees Celsius is a sensible default. A warm shower an hour before bed helps, because the post-shower drop in skin temperature accelerates the same process.",
      },
      { type: "heading", level: 3, text: "5. Food, alcohol and caffeine timing" },
      {
        type: "list",
        items: [
          "Caffeine: a half-life of around five hours. A 2 p.m. coffee is still working at 7 p.m. If sleep is fragile, cut off at noon.",
          "Alcohol: gets you to sleep faster but fragments the second half of the night. Two drinks measurably hurts sleep quality, even if you do not remember waking.",
          "Big meals: a heavy meal in the two hours before bed raises core temperature and slows digestion overnight. Eat the larger meal earlier in the day if you can.",
        ],
      },
      { type: "heading", level: 2, text: "The wind-down routine" },
      {
        type: "paragraph",
        text: "Sleep is not a switch. It is a slope. Give yourself 30 to 60 minutes of decelerating activity before bed. The exact shape matters less than the pattern.",
      },
      {
        type: "list",
        items: [
          "Lights dim, screens dim, voices dim.",
          "Tidy or prep something small for tomorrow so your brain stops planning.",
          "A shower, a book, or some easy stretching. Choose two, do them most nights.",
        ],
      },
      {
        type: "callout",
        text: "If you only have ten minutes, dim the lights, brush your teeth, and read a paper book in bed. That alone outperforms most expensive interventions.",
      },
      { type: "heading", level: 2, text: "What you can stop worrying about" },
      {
        type: "list",
        items: [
          "Most supplements. Magnesium glycinate helps a small subset of people. Melatonin is a phase shifter, not a sedative, and most people misuse it. Everything else is largely marketing.",
          "Blue-light glasses worn from 8 a.m. Pointless for sleep, and they reduce useful daytime light exposure.",
          "Tracker scores. A device that wakes you up to tell you that you slept poorly has just made things worse. Use trends across weeks, not single nights.",
        ],
      },
      { type: "heading", level: 2, text: "The minimum effective routine" },
      {
        type: "ordered-list",
        items: [
          "Get outside in the morning for ten minutes.",
          "Cut caffeine after lunch.",
          "Eat the bigger meal earlier in the day.",
          "Dim the lights an hour before bed.",
          "Bed and rise within a one-hour window, every day.",
        ],
      },
      {
        type: "paragraph",
        text: "Give it three weeks. If sleep is still broken after that, see a doctor. Persistent insomnia, loud snoring or daytime sleepiness despite eight hours in bed are medical issues, not lifestyle ones, and they have very good treatments.",
      },
    ],
  },
  {
    slug: "how-much-protein-do-you-need",
    title: "How much protein you actually need.",
    category: "nutrition",
    excerpt:
      "An honest answer on daily intake, timing and the point where more protein stops doing more.",
    description:
      "An honest, evidence-based guide to daily protein intake. How much you actually need for general health, training and ageing well, plus how to distribute it across meals.",
    author: "The Vital team",
    publishedAt: "2026-04-26",
    readTime: "10 min read",
    featured: false,
    cover:
      "radial-gradient(80% 60% at 20% 100%, #3a2a18 0%, transparent 60%), linear-gradient(135deg, #1f1610 0%, #0a0604 100%)",
    image: "/articles/nutrition-protein.jpg",
    imageAlt:
      "A piece of cooked salmon and dark leafy kale arranged on a deep slate stone surface, lit from one side.",
    content: [
      {
        type: "paragraph",
        text: "Protein is the only macronutrient that almost everyone gets a confident, contradictory opinion on. The official guidelines are too low for most active adults. The fitness internet is shouting numbers that would have you eating chicken at every traffic light. The honest answer sits in the middle, and it is more useful than either extreme.",
      },
      { type: "heading", level: 2, text: "The honest daily range" },
      {
        type: "paragraph",
        text: "Two numbers cover most people. Choose the one that matches what your week actually looks like.",
      },
      {
        type: "list",
        items: [
          "1.2 to 1.6 grams per kilogram of body weight per day for general health and ageing well, especially after 40.",
          "1.6 to 2.2 grams per kilogram per day if you train hard several times a week and want to build or preserve muscle.",
        ],
      },
      {
        type: "paragraph",
        text: "For an 80 kilogram person, that is roughly 100 to 130 grams a day in the general health range, and 130 to 175 grams a day if training. The higher end is for people in a calorie deficit trying to hold on to muscle while losing fat. It is not a magic number.",
      },
      {
        type: "callout",
        text: "If you are over 50, lean toward the higher end of whichever range applies. The body becomes less efficient at using protein as you age, which is one of the main drivers of muscle loss.",
      },
      { type: "heading", level: 2, text: "Distribution across the day" },
      {
        type: "paragraph",
        text: "Total daily intake matters most. Distribution matters second. Once you have hit the daily target, spreading protein across three to four meals of roughly 25 to 40 grams each gets you slightly better muscle protein synthesis than eating it all at dinner.",
      },
      {
        type: "paragraph",
        text: "If your mornings are a write-off, that is fine. Front-load protein at lunch and dinner, and add a snack. The single worst pattern is a tiny breakfast, a sandwich at lunch, and a giant protein bomb at 9 p.m.",
      },
      { type: "heading", level: 2, text: "Plant versus animal protein" },
      {
        type: "paragraph",
        text: "Animal proteins, including dairy, are complete and densely packed. Plant proteins are usually lower in one or more essential amino acids and less dense per gram. Both work. A mostly plant-based eater simply needs to eat slightly more total protein and vary sources across the day.",
      },
      { type: "heading", level: 3, text: "What 30 grams of protein looks like" },
      {
        type: "list",
        items: [
          "150 g cooked chicken breast or salmon",
          "180 g Greek yoghurt with a tablespoon of seeds",
          "Four large eggs",
          "180 g firm tofu plus a small handful of edamame",
          "A scoop of whey or pea protein in milk",
        ],
      },
      { type: "heading", level: 2, text: "When more does not help" },
      {
        type: "paragraph",
        text: "Above roughly 2.2 grams per kilogram per day, returns flatten sharply for almost everyone. Extra protein is not harmful for healthy kidneys, but it crowds out other foods, adds calories, and rarely produces a result you can see in the mirror or on the bar.",
      },
      {
        type: "paragraph",
        text: "Past that point, the variables that matter are training quality, sleep and total energy intake, not chasing another 30 grams of chicken.",
      },
      { type: "heading", level: 2, text: "One simple rule for daily life" },
      {
        type: "paragraph",
        text: "Build every main meal around a protein source first, then add the rest. A palm-sized portion at three meals, plus a snack with protein in it, gets most people very close to their target without weighing anything.",
      },
      {
        type: "paragraph",
        text: "If you want to be more precise, weigh your food for a single week, track the total, and you will have a number to anchor against forever. After that, you can eyeball it.",
      },
    ],
  },
];

export function getAllArticles(): Article[] {
  return [...ARTICLES].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1,
  );
}

export function getAllArticleSlugs(): string[] {
  return ARTICLES.map((a) => a.slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): Article | undefined {
  return getAllArticles().find((a) => a.featured);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getRelatedArticles(slug: string, limit = 2): Article[] {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  const others = getAllArticles().filter((a) => a.slug !== slug);
  const sameCategory = others.filter((a) => a.category === current.category);
  const otherCategory = others.filter((a) => a.category !== current.category);
  return [...sameCategory, ...otherCategory].slice(0, limit);
}

/**
 * Manually curated "best starting points" order. We do not yet have a real
 * popularity metric, so this list is editorially chosen to give new readers
 * a balanced mix across categories.
 */
const POPULAR_SLUGS: readonly string[] = [
  "zone-2-training-practical-guide",
  "how-to-improve-sleep-quality",
  "how-much-protein-do-you-need",
] as const;

export function getPopularArticles(): Article[] {
  const bySlug = new Map(ARTICLES.map((a) => [a.slug, a] as const));
  const curated = POPULAR_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (a): a is Article => Boolean(a),
  );
  const remainder = getAllArticles().filter(
    (a) => !POPULAR_SLUGS.includes(a.slug),
  );
  return [...curated, ...remainder];
}

export function formatPublishedAt(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}
