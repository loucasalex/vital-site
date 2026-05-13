import type { Metadata } from "next";

import { ContentPageShell } from "@/components/ContentPageShell";

const ABOUT_DESCRIPTION =
  "Vital is a modern health and performance publication for real people. Practical guides on training, recovery, nutrition, lifestyle and performance, without biohacking theatre or supplement hype.";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About",
    description: ABOUT_DESCRIPTION,
    type: "article",
    url: "/about",
  },
  twitter: {
    card: "summary",
    title: "About",
    description: ABOUT_DESCRIPTION,
  },
};

export default function AboutPage() {
  return (
    <ContentPageShell
      eyebrow="About"
      title="A quieter publication about being well."
      lead="Vital is a modern health and performance publication for real people. We write practical, evidence-led guides without biohacking theatre, influencer noise or supplement hype."
    >
      <p>
        We started Vital because most health writing on the internet is either
        too loud, too commercial, or too clinical to actually use. Loud
        creators chase clicks. Clinical writing assumes you have a research
        background. Most of us sit somewhere in the middle, trying to train
        well, sleep enough, eat sensibly and feel a bit better next year than
        we did this year. Vital is for that reader.
      </p>

      <h2 id="what-we-cover">What we cover</h2>
      <p>
        Five quiet categories, each with a clear remit:
      </p>
      <ul>
        <li>
          <strong>Training</strong>: how to get fitter, stronger and more
          durable without burning out.
        </li>
        <li>
          <strong>Recovery</strong>: sleep, stress, soft tissue, restoration
          and the things that make training actually work.
        </li>
        <li>
          <strong>Nutrition</strong>: practical guides to protein, energy,
          micronutrients and the questions readers actually ask.
        </li>
        <li>
          <strong>Lifestyle</strong>: the daily inputs that quietly compound,
          from sunlight to screen time to social life.
        </li>
        <li>
          <strong>Performance</strong>: longevity, healthspan and the
          measurable things that mark a body operating well.
        </li>
      </ul>

      <h2 id="how-we-write">How we write</h2>
      <p>
        Every guide is researched, sourced from peer-reviewed work where
        possible, and written in plain English. We try to be honest about
        what we know, what is contested, and what is unknown.
      </p>
      <ul>
        <li>
          We prefer systematic reviews and recognised guidelines over
          single studies, and say so when the evidence base is thin.
        </li>
        <li>
          We do not run sponsored placements or affiliate links.
        </li>
        <li>
          When we get something wrong, we correct it and note it on the
          article.
        </li>
      </ul>

      <h2 id="what-we-do-not-do">What we do not do</h2>
      <ul>
        <li>
          We do not run sponsored placements or paid product reviews.
        </li>
        <li>
          We do not sell supplements, programmes, courses or coaching.
        </li>
        <li>
          We do not platform unverifiable health claims, no matter how
          fashionable they are this quarter.
        </li>
        <li>
          We do not write to optimise time on page. Short articles are fine.
        </li>
      </ul>

      <h2 id="who-we-are">Who we are</h2>
      <p>
        Vital is an independent publication. It is not owned by, affiliated
        with, or funded by any supplement company, training platform, medical
        device manufacturer or media group.
      </p>

      <h2 id="our-promise">Our promise</h2>
      <p>
        We will publish slowly and try to be useful. When we get something
        wrong, we will correct it and say so. When we change our mind, we
        will explain why. That is the whole pitch.
      </p>
    </ContentPageShell>
  );
}
