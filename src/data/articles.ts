import type { CategorySlug } from "./categories";

export type TextSegment = { text: string; href?: string };

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "paragraph"; segments: TextSegment[] }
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
    slug: "daily-30-minute-walk",
    title: "Why a daily 30-minute walk changes everything.",
    category: "lifestyle",
    excerpt:
      "The most undersold habit in health writing. What thirty quiet minutes of walking, every day, actually does for your body and your head.",
    description:
      "A practical guide to building a daily walking habit. What thirty minutes of low-intensity movement actually does for cardiovascular health, blood sugar and mood, plus how to fit it into a normal week.",
    author: "The Vital team",
    publishedAt: "2026-05-13",
    readTime: "5 min read",
    featured: false,
    cover:
      "radial-gradient(80% 60% at 100% 0%, #2d2418 0%, transparent 60%), radial-gradient(70% 50% at 0% 100%, #1a1610 0%, transparent 60%), linear-gradient(135deg, #1d1812 0%, #07050a 100%)",
    image: "/articles/lifestyle-walking.jpg",
    imageAlt:
      "A solitary figure walking down a tree-lined street in the warm low light of late afternoon, long shadows falling across the path.",
    content: [
      {
        type: "paragraph",
        text: "It is the most undersold habit in health writing. Not a class, not a programme, not a metric to chase. Just thirty minutes a day on your feet, outside if possible, at a pace where you can hold a conversation.",
      },
      {
        type: "paragraph",
        text: "It looks like nothing. It is one of the few things that quietly improves almost every system in your body at the same time, and it is one of the very few that almost everyone can actually keep up.",
      },
      { type: "heading", level: 2, text: "What thirty minutes buys you" },
      {
        type: "paragraph",
        text: "Walking at a normal pace sits comfortably in cardio zone 1. It is light enough to be sustainable every day, hard enough to nudge the systems that matter. Done daily, the effects accumulate without you noticing.",
      },
      {
        type: "list",
        items: [
          "Cardiovascular fitness. Daily low-intensity work gently raises aerobic capacity over months. It will not make you fast, but it lowers your resting heart rate and improves how efficiently your heart pumps.",
          "Blood sugar. A short walk after a meal blunts the post-meal glucose spike more than almost any supplement or hack on the internet. Ten minutes is enough to matter.",
          "Mood. The combination of rhythmic movement, daylight and a change of scenery is consistently associated with lower self-reported anxiety. It is not a cure, but it is real.",
          "Joints and tissue. Cartilage is fed by movement, not rest. A daily easy walk keeps knees, hips and ankles working without loading them like a workout.",
          "Mental space. Thirty uninterrupted minutes outside is one of the few places left in modern life where nothing is asking for your attention.",
        ],
      },
      {
        type: "callout",
        text: "If the only health habit you ever build is a daily 30-minute walk, you have done more than most people manage in a decade of starting and quitting programmes.",
      },
      { type: "heading", level: 2, text: "How to actually fit it in" },
      {
        type: "paragraph",
        text: "The point of walking is that it does not require willpower if you remove the friction. Pick a time the rest of your life already cooperates with.",
      },
      {
        type: "list",
        items: [
          "Morning. Walk straight after your first coffee. You get daylight on your retina, which sets your sleep clock for the night.",
          "Lunch. A loop around the block after eating shifts blood sugar, breaks up sitting, and clears your head for the afternoon.",
          "Evening. After dinner, before the sofa. It separates the work day from the night and helps with digestion.",
        ],
      },
      {
        type: "paragraph",
        text: "Pick one of these three and do it most days. Two walks is better than one. Three walks is a quiet luxury. None of them has to be brisk or technical.",
      },
      { type: "heading", level: 2, text: "What to expect over time" },
      {
        type: "list",
        items: [
          "Week 1: it feels short. Resist the temptation to make it harder.",
          "Week 4: you are no longer thinking about whether to go. The habit anchors itself to whatever you paired it with.",
          "Week 12: resting heart rate is usually a couple of beats lower, sleep is a touch deeper, mood is more stable. Nothing dramatic. Everything slightly better.",
        ],
      },
      { type: "heading", level: 2, text: "Common objections, briefly" },
      {
        type: "list",
        items: [
          "It is too short to count. It is not. Daily, low-intensity volume is the most under-credited variable in long-term health.",
          "It will not make me lose weight. Probably not on its own. It will, however, change appetite, sleep and mood in ways that make every other change easier.",
          "I do not have thirty minutes. You almost certainly have two ten-minute windows and a five. Split it.",
          "It is raining. Wear a coat. Keep going. The continuity is the point.",
        ],
      },
      { type: "heading", level: 2, text: "The honest bottom line" },
      {
        type: "paragraph",
        text: "A daily walk is not exciting and it does not market well. It is, by a wide margin, the highest-return health habit available to most people. Start tomorrow. Do not stop. Most of the rest of this site assumes you already are.",
      },
    ],
  },
  {
    slug: "how-to-build-better-energy",
    title: "How to build better energy without overhauling your life.",
    category: "performance",
    excerpt:
      "Most people do not need a supplement stack or a biohacking routine. They need to sleep enough and stop chasing every new optimisation. A boring, evidence-led guide to feeling functional.",
    description:
      "An honest look at the foundational levers that actually move energy levels: sleep, light, food, caffeine, movement and stress, plus the things that quietly do not help.",
    author: "The Vital team",
    publishedAt: "2026-05-12",
    readTime: "6 min read",
    featured: false,
    cover:
      "radial-gradient(80% 60% at 0% 0%, #1a2540 0%, transparent 60%), radial-gradient(60% 50% at 100% 100%, #0d1426 0%, transparent 60%), linear-gradient(155deg, #0f1626 0%, #050810 100%)",
    image: "/articles/performance-energy.jpg",
    imageAlt:
      "A single dark cup of coffee on a slate countertop beside a window in the soft cool light of early morning.",
    content: [
      {
        type: "paragraph",
        text: "Energy is the wrong word, but it is the one we all use, so we will keep using it. What people mean when they say they have no energy is usually some mixture of poor sleep, low daylight, too much stress, not enough movement, food at strange hours, and caffeine in the wrong places.",
      },
      {
        type: "paragraph",
        text: "Almost none of that requires a supplement stack, a biohacking routine or a new bracelet. Most of it is boring, repeatable and free. This is the short version.",
      },
      { type: "heading", level: 2, text: "Where energy actually comes from" },
      {
        type: "paragraph",
        text: "On a daily timescale, how you feel is mostly downstream of six levers. None of them are exciting individually. Together they do almost all of the work.",
      },
      {
        type: "ordered-list",
        items: [
          "Sleep. Both how much and how regular.",
          "Light. Morning daylight on your eyes, less artificial light at night.",
          "Food. Enough total food, enough protein, eaten at sensible times.",
          "Caffeine. The right amount, in the right window.",
          "Movement. Most days, mostly light.",
          "Stress and emotional load. The variable everyone wants to skip.",
        ],
      },
      {
        type: "paragraph",
        text: "Almost all chronic low energy in healthy adults is some combination of these six being off. Fix the easy ones first.",
      },
      { type: "heading", level: 2, text: "Sleep, first and last" },
      {
        type: "paragraph",
        text: "If sleep is the variable that is out, nothing else compensates. Caffeine, training and food cannot patch over a chronic short sleep schedule. The two things that matter most: a regular bedtime, and getting outside in the first hour after waking.",
      },
      {
        type: "paragraph",
        text: "If you only do one thing this week, do those two. Most other interventions are downstream.",
      },
      { type: "heading", level: 2, text: "Caffeine, used like a tool" },
      {
        type: "list",
        items: [
          "Delay your first coffee by 60 to 90 minutes after waking. Let cortisol rise naturally first. Your morning will feel less spiky.",
          "Cut off caffeine by early afternoon. Around noon for sensitive sleepers, 2 p.m. as a generous limit. Caffeine has a half-life of about five hours.",
          "Two coffees a day is plenty for most people. Three is a ceiling, not a target.",
        ],
      },
      { type: "heading", level: 2, text: "Eat for steady fuel" },
      {
        type: "paragraph",
        text: "Energy dips through the day are often a food problem. The pattern that works for most people: enough total food, protein at every main meal, and not letting blood sugar yo-yo on a diet of refined carbs and snacks.",
      },
      {
        type: "list",
        items: [
          "Eat a real breakfast, even if it is small. A protein source plus something slow.",
          "Build lunch around a protein source rather than around bread or rice.",
          "Save the largest carb load for after training or after the working day, not the start of it.",
        ],
      },
      { type: "heading", level: 2, text: "Move most days, mostly easy" },
      {
        type: "paragraph",
        text: "The fastest way to feel more energetic is, paradoxically, to spend more energy. A daily thirty-minute walk, plus two or three light-to-moderate training sessions a week, is the boring foundation. Anything beyond that is bonus, not requirement.",
      },
      {
        type: "callout",
        text: "Counterintuitive but consistent: people with low energy almost always benefit more from gentle daily movement than from rest. Resting hard is rarely the missing ingredient.",
      },
      { type: "heading", level: 2, text: "The stress lever everyone skips" },
      {
        type: "paragraph",
        text: "Chronic stress is the most common driver of low energy in healthy people, and the hardest one to read on a spreadsheet. The marker to watch is not how busy you feel. It is whether you have any unstructured time in your week at all.",
      },
      {
        type: "paragraph",
        text: "Twenty minutes a day with nothing scheduled, no input, no phone, walks or sit or stares at a wall, will do more for energy than another supplement. It feels strange the first week. It works by the third.",
      },
      { type: "heading", level: 2, text: "What does not move the needle" },
      {
        type: "list",
        items: [
          "Most energy supplements. Caffeine works, taurine and B vitamins do not noticeably improve energy if you eat a normal diet.",
          "Cold plunges as a daily energy hack. They feel sharp, but the effect is short-lived and inconsistent.",
          "Tracking every metric. The act of tracking does not produce energy. Sleeping and eating better does.",
        ],
      },
      { type: "heading", level: 2, text: "A simple one-week reset" },
      {
        type: "ordered-list",
        items: [
          "Pick a bedtime within a 30-minute window. Stick to it for seven nights.",
          "Get outside within an hour of waking, even briefly, every day.",
          "Move the last coffee of the day to before lunch.",
          "Eat protein at all three main meals.",
          "Take one thirty-minute walk a day, ideally after a meal.",
          "Block twenty minutes of unstructured time. Use it for nothing in particular.",
        ],
      },
      {
        type: "paragraph",
        text: "If a full week of that does not noticeably move how you feel, that is useful information. Persistent fatigue with other symptoms (weight changes, poor mood, breathlessness, brain fog that does not lift) is worth a conversation with a doctor. There are real medical reasons for low energy, and they have real treatments.",
      },
      { type: "heading", level: 2, text: "The honest bottom line" },
      {
        type: "paragraph",
        text: "Energy is built, not bought. Sleep enough, see daylight early, eat enough protein, time caffeine like an adult, move most days, and leave a little room in the week for nothing. Everything else is decoration.",
      },
    ],
  },
  {
    slug: "hrv-explained-simply",
    title: "HRV explained simply.",
    category: "performance",
    excerpt:
      "Heart rate variability is everywhere on wearables now. What it actually measures, what a good number means, and how to use it without letting a morning score run your week.",
    description:
      "A plain-language guide to heart rate variability (HRV). What it measures, why it changes, how to read your baseline on a wearable, and when to act on it versus when to ignore it.",
    author: "The Vital team",
    publishedAt: "2026-05-17",
    readTime: "8 min read",
    featured: false,
    cover:
      "radial-gradient(80% 60% at 50% 0%, rgba(245, 241, 232, 0.12) 0%, transparent 65%), radial-gradient(70% 50% at 0% 100%, #1a2540 0%, transparent 60%), linear-gradient(180deg, #131316 0%, #07070a 100%)",
    image: "/articles/performance-hrv.jpg",
    imageAlt:
      "A fitness watch on a wrist resting on dark bedding in soft blue morning light, shallow depth of field.",
    content: [
      {
        type: "paragraph",
        text: "Heart rate variability, or HRV, has moved from sports labs to breakfast tables. Your watch reports a number each morning. Apps colour it green or red. Coaches quote it. The implication is that a single score tells you whether to train hard, rest, or cancel your life.",
      },
      {
        type: "paragraph",
        text: "HRV is useful. It is also widely misunderstood. This guide explains what the number actually reflects, why it moves day to day, and how to use it as one signal among many, not as a verdict on your body.",
      },
      { type: "heading", level: 2, text: "What HRV actually is" },
      {
        type: "paragraph",
        text: "Your heart does not beat like a metronome. The gap between beats varies slightly from one beat to the next. That variation is heart rate variability.",
      },
      {
        type: "paragraph",
        text: "Higher HRV, in most healthy adults, generally means your autonomic nervous system has more flexibility to shift between alertness and calm. Lower HRV often shows up when you are stressed, ill, under-slept, or carrying a heavy training load. It is a window into recovery and nervous system balance, not a grade on your fitness.",
      },
      {
        type: "list",
        items: [
          "It is measured in milliseconds between heartbeats (common on chest straps and many watches overnight).",
          "Apps often show a single daily score, usually from a morning reading or an overnight average.",
          "The number is personal. Your useful range is not the same as someone else's.",
        ],
      },
      { type: "heading", level: 2, text: "The nervous system, without the lecture" },
      {
        type: "paragraph",
        text: "Two branches of your autonomic nervous system pull on the heart like reins. The sympathetic branch ramps you up (training, deadlines, caffeine, arguments). The parasympathetic branch calms you down (sleep, easy breathing, safety). HRV reflects how much room you have to move between those states.",
      },
      {
        type: "callout",
        text: "HRV is not heart rate. A low resting heart rate can coexist with low HRV when you are tired or overreached. Check both trends, not one number in isolation.",
      },
      { type: "heading", level: 2, text: "Why your score moves" },
      {
        type: "paragraph",
        text: "Day-to-day swings are normal. A single low morning is often noise. Several lows in a row, alongside how you feel, usually means something real is stacking up.",
      },
      {
        type: "list",
        items: [
          "Sleep. Short or fragmented sleep is one of the fastest ways to drop HRV.",
          "Alcohol. Even modest drinking often suppresses overnight HRV more than people expect.",
          "Hard training. A heavy session can lower HRV for one to three days while you adapt.",
          "Illness and travel. Jet lag, colds and chronic stress all show up in the data.",
          "Measurement consistency. Different devices, wrist positions and sick nights distort comparisons.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "If HRV is low and you also slept badly, the first fix is usually ",
          },
          {
            text: "sleep hygiene",
            href: "/recovery/how-to-improve-sleep-quality",
          },
          {
            text: ", not a new supplement stack.",
          },
        ],
      },
      { type: "heading", level: 2, text: "What a good number means" },
      {
        type: "paragraph",
        text: "There is no universal HRV target. Age, genetics, fitness, device and measurement method all shift the baseline. A score that looks low on a leaderboard might be fine for you if it is stable and you feel well.",
      },
      {
        type: "list",
        items: [
          "Compare yourself to your own rolling average, usually a seven to twenty-eight day baseline on the app you use.",
          "Look for sustained trends, not one red morning after a late night.",
          "Pair HRV with subjective markers: mood, soreness, motivation, session quality.",
          "Use resting heart rate as a cross-check. Both drifting up for a week often means load or life stress is outpacing recovery.",
        ],
      },
      { type: "heading", level: 2, text: "How to use HRV without obsessing" },
      {
        type: "paragraph",
        text: "The point of tracking is better decisions, not anxiety before coffee. A simple framework beats checking the app every hour.",
      },
      {
        type: "ordered-list",
        items: [
          "Measure the same way most days. Overnight on the wrist you already wear, or first thing with the same posture.",
          "Green or at baseline: train as planned. You do not need permission from the watch, but alignment is reassuring.",
          "Moderately below baseline: keep training if you feel fine, but avoid stacking max efforts. Prefer easy aerobic work.",
          "Well below baseline for three or more days: pull volume back, prioritise sleep and food, and treat it as a recovery week signal.",
          "Ignore single-day spikes up or down unless symptoms match.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "Remember that ",
          },
          {
            text: "recovery is more than rest",
            href: "/recovery/why-recovery-is-not-rest",
          },
          {
            text: ". HRV is one line on the dashboard. Sleep, nutrition, easy movement and training load still do most of the work.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Wearables: useful or noise?" },
      {
        type: "paragraph",
        text: "Consumer wearables are good enough for trends if you wear them consistently. They are not lab-grade. Optical sensors on the wrist can misread during restless sleep, tight straps, or cold hands. Chest straps are more accurate but less convenient.",
      },
      {
        type: "list",
        items: [
          "Pick one ecosystem and stay with it for months before judging whether it helps.",
          "Turn off push notifications that score your readiness before you have had water and daylight.",
          "Use weekly averages in the app, not the daily drama.",
          "If the number makes you skip movement you would otherwise enjoy, the tool has stopped helping.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "Most people get more return from fixing ",
          },
          {
            text: "energy fundamentals",
            href: "/performance/how-to-build-better-energy",
          },
          {
            text: " than from optimising HRV to the last millisecond.",
          },
        ],
      },
      { type: "heading", level: 2, text: "When not to train based on HRV alone" },
      {
        type: "paragraph",
        text: "A low HRV day is not automatically a rest day. Some athletes compete well on depressed scores. Others feel great with a mediocre number. Use HRV to adjust the edges of the week, not to veto every session.",
      },
      {
        type: "list",
        items: [
          "Train if: HRV is slightly down but sleep was fine, legs feel fresh, and the session is already planned as moderate.",
          "Modify if: HRV is down, sleep was poor, and you planned intervals or a heavy lift. Swap for easy cardio or technique work.",
          "Rest if: HRV, resting heart rate, mood and performance are all off for several days, or you are getting sick.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "Easy aerobic work such as ",
          },
          {
            text: "Zone 2",
            href: "/training/zone-2-training-practical-guide",
          },
          {
            text: " often supports recovery without adding much nervous system stress. Hard intervals on a depleted week usually do not.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Practical takeaways" },
      {
        type: "list",
        items: [
          "HRV measures beat-to-beat variation, a rough read on nervous system flexibility.",
          "Your baseline matters more than any absolute number or online chart.",
          "Sleep, alcohol, illness and training load move the score faster than most hacks.",
          "Use seven-day trends plus how you feel, not one morning in isolation.",
          "If tracking increases stress, simplify or stop. The watch works for you, not the other way around.",
        ],
      },
      { type: "heading", level: 2, text: "The honest bottom line" },
      {
        type: "paragraph",
        text: "HRV is a useful nudge toward recovery when life and training pile up. It is not a oracle. Build a stable sleep schedule, eat enough, train with some easy days in the mix, and use your wearable to confirm what your body already hinted at.",
      },
      {
        type: "paragraph",
        text: "Persistent chest pain, palpitations, fainting or unexplained breathlessness are medical issues, not wearable issues. See a clinician. For everyone else, treat HRV as context, keep the boring habits first, and let the number support your judgment instead of replacing it.",
      },
    ],
  },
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
    slug: "strength-training-for-longevity",
    title: "Strength training for longevity: what actually moves the needle.",
    category: "training",
    excerpt:
      "Muscle and bone are not vanity metrics. They are the infrastructure that keeps you independent, resilient and injury-resistant as the decades pass. A calm, practical guide to lifting for a long life.",
    description:
      "A practical guide to strength training for longevity. What the evidence supports, a minimum effective programme for busy adults, and how to pair lifting with cardio, sleep and protein without the hype.",
    author: "The Vital team",
    publishedAt: "2026-05-15",
    readTime: "11 min read",
    featured: false,
    cover:
      "radial-gradient(90% 70% at 100% 0%, #2a3220 0%, transparent 55%), radial-gradient(70% 55% at 0% 100%, #101610 0%, transparent 55%), linear-gradient(140deg, #161c14 0%, #050707 100%)",
    image: "/articles/training-strength-longevity.jpg",
    imageAlt:
      "A pair of worn leather lifting straps and a chalk-dusted barbell on a dark gym floor in soft side light.",
    content: [
      {
        type: "paragraph",
        text: "Longevity conversations online drift quickly toward supplements, cold exposure and exotic biomarkers. The intervention with some of the strongest observational and trial evidence is much less photogenic: picking up something heavy, a few times a week, for years.",
      },
      {
        type: "paragraph",
        text: "Strength training is not only for people who want bigger arms. It builds and preserves muscle, yes, but it also loads bone, trains balance, improves glucose control and makes the ordinary tasks of life (carrying bags, getting off the floor, recovering from a fall) easier for longer. This guide is for adults who are not preparing for a platform meet. It is for people who want a body that still works well at seventy.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why strength matters beyond muscle",
      },
      {
        type: "paragraph",
        text: "Muscle mass peaks in your thirties and drifts down from there unless you deliberately push back. That drift is not cosmetic. It is tied to falls, frailty, slower recovery from illness and a higher risk of losing independence.",
      },
      {
        type: "list",
        items: [
          "Bone density responds to load. Walking helps maintenance; squats, hinges and carries actually signal bone to stay dense.",
          "Connective tissue and joint capacity improve when you move through full ranges under control, not when you avoid loading altogether.",
          "Metabolic health improves because muscle is a large sink for glucose. More muscle generally means better blood sugar handling, even without changing your weight much.",
          "Confidence in movement compounds. People who feel strong on a barbell tend to move more in daily life, which feeds back into everything else.",
        ],
      },
      {
        type: "callout",
        text: "The goal is not to look like a poster. The goal is to keep a reserve of strength, bone and balance that you can spend down slowly across decades, not in a single bad year.",
      },
      {
        type: "heading",
        level: 2,
        text: "What the evidence actually supports",
      },
      {
        type: "paragraph",
        text: "No single study proves that a specific rep scheme will add years to your life. The useful signal comes from large cohorts, randomised trials in older adults and decades of sports medicine practice converging on the same picture.",
      },
      {
        type: "list",
        items: [
          "Resistance training is consistently associated with lower all-cause mortality in observational data, especially when people also do some aerobic work.",
          "Trials in adults over sixty show that two to three sessions per week improve strength, gait speed and markers of frailty, even when participants start from a low base.",
          "Intensity matters more than novelty. Sets taken close to failure (roughly two to four reps left in the tank) build strength and muscle more reliably than endless light pump work.",
          "Consistency over years beats perfection for a month. The dose that works is the one you will still be doing next winter.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "Cardio still matters. ",
          },
          {
            text: "Easy aerobic work",
            href: "/training/zone-2-training-practical-guide",
          },
          {
            text: " supports heart, vessels and recovery between harder sessions. Strength and cardio are not competitors. They are two lines on the same bank account.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "A minimum effective programme",
      },
      {
        type: "paragraph",
        text: "You do not need a six-day split. Most busy adults who are new or returning to lifting do well on two or three full-body sessions per week, forty-five to sixty minutes each, built around a handful of compound patterns.",
      },
      { type: "heading", level: 3, text: "The movement menu" },
      {
        type: "list",
        items: [
          "Squat pattern: goblet squat, split squat or leg press.",
          "Hinge pattern: Romanian deadlift, trap-bar deadlift or hip hinge with dumbbells.",
          "Push: bench press, dumbbell press or push-ups progressed over time.",
          "Pull: row variation and lat pulldown or pull-up progression.",
          "Carry or brace: farmer carry, suitcase carry or dead bug for trunk control.",
        ],
      },
      { type: "heading", level: 3, text: "Sets, reps and progression" },
      {
        type: "list",
        items: [
          "Two to four hard sets per movement, two or three times per week.",
          "Most work in the six to twelve rep range for muscle and joint-friendly loading. Heavier fives are fine if technique is solid.",
          "Add a little load, a rep, or a set when the last session felt manageable. Small jumps beat heroic weeks followed by layoffs.",
          "Stop most sets with one to three reps still in reserve. Grinding every set to failure is unnecessary and tends to beat up joints.",
        ],
      },
      {
        type: "heading", level: 3, text: "A simple weekly template" },
      {
        type: "list",
        items: [
          "Monday: squat pattern, push, row, carry.",
          "Thursday: hinge, single-leg work, pull, trunk.",
          "Optional Saturday: repeat the day you enjoy more, or swap in a long easy walk instead.",
        ],
      },
      {
        type: "paragraph",
        text: "If three days is not realistic, two full-body sessions still move the needle. One session is maintenance at best. Zero is the default the body accepts.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to pair lifting with the rest of your week",
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "Treat strength as the anchor and arrange everything else around recovery. Most weeks look like: two or three lifts, two ",
          },
          {
            text: "Zone 2 sessions",
            href: "/training/zone-2-training-practical-guide",
          },
          {
            text: ", and ",
          },
          {
            text: "daily easy walking",
            href: "/lifestyle/daily-30-minute-walk",
          },
          {
            text: " if you can manage it. That is enough for health and longevity without living in Lycra.",
          },
        ],
      },
      {
        type: "list",
        items: [
          "Separate your hardest lift day from your longest cardio day when possible. Same-day is fine; back-to-back max efforts are not.",
          "Walk on lunch breaks or after dinner. It aids recovery and blood sugar without counting as another workout to dread.",
          "Keep one day genuinely easy. Not a forced rest day full of chores. An actual downshift.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Recovery, protein and age",
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "Training provides the signal. ",
          },
          {
            text: "Sleep",
            href: "/recovery/how-to-improve-sleep-quality",
          },
          {
            text: " and ",
          },
          {
            text: "protein",
            href: "/nutrition/how-much-protein-do-you-need",
          },
          {
            text: " provide the materials. Skimp on either and you will feel like lifting does not work, when the programme was never the bottleneck.",
          },
        ],
      },
      {
        type: "list",
        items: [
          "Aim for seven to eight hours in bed most nights. Fragmented sleep blunts strength gains as reliably as skipping sessions.",
          "After forty, lean toward the higher end of daily protein guidance: roughly 1.6 to 2.0 grams per kilogram if you train, spread across meals.",
          "Deload every six to ten weeks, or whenever sleep, mood and bar speed all trend down together. Cut volume in half for a week, keep some intensity, then build again.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "If ",
          },
          {
            text: "energy is chronically flat",
            href: "/performance/how-to-build-better-energy",
          },
          {
            text: ", fix sleep, food and stress before adding a fourth gym day. More volume on an empty tank is how people conclude that lifting is not for them.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes to avoid",
      },
      {
        type: "list",
        items: [
          "Programme hopping every month. Progress lives in repeating the same movements long enough to get better at them.",
          "Chasing soreness. Being wrecked is not proof the session worked.",
          "Skipping legs and pulls. Upper-body bench culture builds arms, not long-term resilience.",
          "Ignoring pain that changes your movement. Sharp, joint-line or one-sided pain deserves a physio, not another set.",
          "All supplements, no barbell. Creatine has evidence. Most other powders do not replace training.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Practical takeaways",
      },
      {
        type: "ordered-list",
        items: [
          "Train full body two or three times per week. Compound lifts, most sets with a rep or two left.",
          "Keep easy cardio and daily walking in the week. Strength plus aerobic work is the combination the data likes.",
          "Eat enough protein and protect sleep like part of the programme, not an afterthought.",
          "Progress slowly for years. The win is still lifting, not limping, in your next decade.",
        ],
      },
      { type: "heading", level: 2, text: "The honest bottom line" },
      {
        type: "paragraph",
        text: "Strength training for longevity is not a twelve-week challenge. It is a standing appointment with gravity, kept for life. Two or three honest sessions a week, paired with easy movement and the boring recovery habits, will do more for how you age than almost anything trending on social media. Start light, learn the movements, and stay with it.",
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
    slug: "why-recovery-is-not-rest",
    title: "Why recovery is not rest.",
    category: "recovery",
    excerpt:
      "Rest is one ingredient. Recovery is the full process of adapting to training, stress and life. What active recovery actually means, and how to build a week that repairs instead of stalls.",
    description:
      "Recovery is not the same as rest. A practical guide to what recovery actually involves: sleep, nutrition, easy movement, load management and stress, plus signs you are under-recovered and a simple weekly template.",
    author: "The Vital team",
    publishedAt: "2026-05-16",
    readTime: "9 min read",
    featured: false,
    cover:
      "radial-gradient(90% 70% at 0% 0%, #1a2840 0%, transparent 55%), radial-gradient(70% 55% at 100% 100%, #121820 0%, transparent 55%), linear-gradient(150deg, #141a24 0%, #050707 100%)",
    image: "/articles/recovery-not-rest.jpg",
    imageAlt:
      "A foam roller and resistance band on a yoga mat in soft morning light, with a calm empty room behind.",
    content: [
      {
        type: "paragraph",
        text: "Recovery has become a lifestyle category. Compression boots, cold plunges, infrared panels, recovery smoothies. Most of it sells the feeling of doing something without changing the variables that actually decide whether you adapt or just get tired.",
      },
      {
        type: "paragraph",
        text: "Here is the useful distinction: rest is stopping. Recovery is the process your body uses to repair tissue, refill fuel stores, calm the nervous system and get ready for the next demand. You need both, but they are not the same thing, and confusing them is why many people train hard, rest hard, and still feel flat.",
      },
      { type: "heading", level: 2, text: "What recovery actually is" },
      {
        type: "paragraph",
        text: "After a hard session, muscle fibres need repair, glycogen needs refilling, connective tissue needs load and unload in the right ratio, and your autonomic nervous system needs to shift back toward calm. None of that happens because you sat on the sofa for forty-eight hours. It happens when sleep, food, easy movement and sensible training volume line up over days and weeks.",
      },
      {
        type: "list",
        items: [
          "Structural repair. Protein, sleep and time. Skimp on any of the three and soreness lingers longer than it should.",
          "Metabolic refill. Carbohydrates and sleep restore glycogen. Under-eating while training hard is a common hidden recovery failure.",
          "Nervous system downshift. Easy walking, breath work, social connection and actual downtime move you out of fight-or-flight mode. Scrolling in bed does not.",
          "Load management. The week you just had matters as much as the day after a session. Recovery is a pattern, not an event.",
        ],
      },
      {
        type: "callout",
        text: "If your recovery plan is only rest days and gadgets, you are optimising the least important slice of the pie.",
      },
      { type: "heading", level: 2, text: "Rest is necessary. It is not sufficient." },
      {
        type: "paragraph",
        text: "Complete rest has a place. After illness, injury flare-ups or a genuinely brutal week, a downshift day helps. The mistake is treating every tired week as a rest problem when the real issue is often sleep debt, under-fuelling, or training that is too hard too often.",
      },
      {
        type: "list",
        items: [
          "Rest without sleep still fails. Eight hours in bed beats any recovery modality invented this decade.",
          "Rest without food still fails. Chronic low energy after training is often a protein or total calorie issue, not a recovery product issue.",
          "Rest without any movement can backfire. Joints stiffen, mood drops, and easy blood flow that helps repair never shows up.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "The boring foundation is still ",
          },
          {
            text: "sleep done properly",
            href: "/recovery/how-to-improve-sleep-quality",
          },
          {
            text: ". Everything else is seasoning.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Active recovery: what actually helps" },
      {
        type: "paragraph",
        text: "Active recovery means low-stress movement and habits that support repair without adding meaningful training load. It is not a second workout dressed up in wellness language.",
      },
      {
        type: "list",
        items: [
          "Easy walking. Twenty to forty minutes at a conversational pace improves blood flow, mood and glucose control without beating up tissue.",
          "Mobility and gentle stretching. Five to fifteen minutes on tight areas after sitting or hard sessions. Not an hour of foam rolling while watching television.",
          "Light cycling or swimming. Useful if your main training is high impact. Keep heart rate low and effort genuinely easy.",
          "Breathing and downshift time. Ten minutes with no input, a shower, or a walk without headphones. The goal is nervous system calm, not productivity.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "A ",
          },
          {
            text: "daily thirty-minute walk",
            href: "/lifestyle/daily-30-minute-walk",
          },
          {
            text: " is one of the highest-return recovery tools available. It is also the thing people skip because it does not look like recovery on social media.",
          },
        ],
      },
      { type: "heading", level: 2, text: "How training and recovery fit together" },
      {
        type: "paragraph",
        text: "Recovery does not happen in a vacuum. The stimulus has to match the repair capacity. Hard training without enough easy days, sleep or food is not discipline. It is debt.",
      },
      {
        type: "list",
        items: [
          "Alternate hard and easy. After a heavy lower-body day, the next day should not be another max effort on the same patterns.",
          "Keep most cardio easy. Hard intervals have a place. They should not fill every session you label cardio.",
          "Deload on purpose. Every six to ten weeks, or when performance, sleep and mood all slide together, cut volume in half for a week. Keep some intensity, drop the pile-on.",
          "Strength still matters. Muscle and tendon adapt to load. Under-training and over-resting do not build resilience.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "If you lift, pair hard sessions with ",
          },
          {
            text: "Zone 2 work",
            href: "/training/zone-2-training-practical-guide",
          },
          {
            text: " and walking rather than adding more intensity everywhere. If you are new to lifting, read ",
          },
          {
            text: "strength training for longevity",
            href: "/training/strength-training-for-longevity",
          },
          {
            text: " for a sane weekly template before you worry about recovery gadgets.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Nutrition and stress: the quiet levers" },
      {
        type: "paragraph",
        segments: [
          {
            text: "Training breaks you down on purpose. ",
          },
          {
            text: "Protein",
            href: "/nutrition/how-much-protein-do-you-need",
          },
          {
            text: " and enough total food build you back up. Chronic under-eating while training three or four times a week is one of the most common reasons people feel they recover poorly.",
          },
        ],
      },
      {
        type: "list",
        items: [
          "Protein at every main meal. Roughly twenty-five to forty grams per sitting for most adults who train.",
          "Carbohydrates around harder sessions. You do not need a perfect plan. You do need fuel on the days you actually work.",
          "Alcohol and late heavy meals. Both fragment sleep and blunt repair. Not forbidden. Just costly when recovery is the goal.",
          "Stress load. Work pressure, poor sleep and emotional strain compete for the same recovery resources as your gym sessions.",
        ],
      },
      {
        type: "paragraph",
        segments: [
          {
            text: "When ",
          },
          {
            text: "energy feels chronically low",
            href: "/performance/how-to-build-better-energy",
          },
          {
            text: ", fix sleep, food and life load before buying another recovery tool. The tool is rarely the bottleneck.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Signs you are under-recovered" },
      {
        type: "paragraph",
        text: "Track trends across one to two weeks, not a single bad morning. Several of these together usually mean the week needs less load, not more willpower.",
      },
      {
        type: "list",
        items: [
          "Resting heart rate elevated several mornings in a row.",
          "Sessions that used to feel manageable now feel heavy from the first set or first kilometre.",
          "Sleep is long enough on paper but you wake unrefreshed most days.",
          "Irritability, brain fog, or loss of appetite without another explanation.",
          "Small aches that do not settle between sessions.",
          "Needing caffeine to feel normal by mid-morning, every day.",
        ],
      },
      {
        type: "callout",
        text: "One tired day is life. A fortnight of flat sessions, broken sleep and grumpy evenings is a recovery problem worth addressing directly.",
      },
      { type: "heading", level: 2, text: "A simple recovery-friendly week" },
      {
        type: "paragraph",
        text: "This is a template for a busy adult who trains two or three times a week and wants to feel better, not a professional athlete schedule.",
      },
      {
        type: "ordered-list",
        items: [
          "Two or three strength or hard training days, spaced out.",
          "Two easy aerobic sessions (walks count).",
          "One day that is genuinely light: walk, mobility, early night.",
          "Daily protein and a consistent sleep window.",
          "Optional deload week when markers slide for more than ten days.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What you can stop buying into",
      },
      {
        type: "list",
        items: [
          "Cold exposure as a daily requirement. Useful for some people, some of the time. Not a substitute for sleep.",
          "Extreme fasting on hard training weeks. Often reduces repair more than it helps.",
          "Back-to-back rest days with zero movement. Usually worse than an easy walk.",
          "Treating soreness as failure. Some soreness is normal. Persistent joint pain or declining performance is not.",
        ],
      },
      { type: "heading", level: 2, text: "The honest bottom line" },
      {
        type: "paragraph",
        text: "Recovery is the whole system: sleep, food, easy movement, sensible training load and a life that is not permanently maxed out. Rest is one lever. Pull it when you need to, but do not mistake lying still for repairing well.",
      },
      {
        type: "paragraph",
        text: "Build the boring week first. Walk most days, sleep on schedule, eat enough protein, train hard when it is time to train hard, and go easy when it is not. The gadgets can wait until that foundation is boringly consistent.",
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

/**
 * Canonical path for an article on the site. Centralised so the URL shape
 * can change in one place. Today: /[category]/[slug].
 */
export function getArticlePath(
  article: Pick<Article, "slug" | "category">,
): string {
  return `/${article.category}/${article.slug}`;
}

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
  "daily-30-minute-walk",
  "hrv-explained-simply",
  "why-recovery-is-not-rest",
  "how-to-improve-sleep-quality",
  "how-much-protein-do-you-need",
  "zone-2-training-practical-guide",
  "how-to-build-better-energy",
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
