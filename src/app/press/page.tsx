import type { Metadata } from "next";
import Link from "next/link";

import { ContentPageShell } from "@/components/ContentPageShell";

const PRESS_DESCRIPTION =
  "A short reference for journalists, editors and researchers writing about Vital, including the publication&rsquo;s focus, positioning and citation guidance.";

export const metadata: Metadata = {
  title: "Press",
  description:
    "A short reference for journalists, editors and researchers writing about Vital, including the publication's focus, positioning and citation guidance.",
  alternates: { canonical: "/press" },
  openGraph: {
    title: "Press",
    description: PRESS_DESCRIPTION,
    type: "article",
    url: "/press",
  },
  twitter: {
    card: "summary",
    title: "Press",
    description: PRESS_DESCRIPTION,
  },
};

export default function PressPage() {
  return (
    <ContentPageShell
      eyebrow="For media"
      title="Press."
      lead="A short reference for journalists, editors and researchers writing about Vital."
    >
      <h2 id="about">About Vital</h2>
      <p>
        Vital is an independent editorial publication covering training,
        recovery, nutrition, lifestyle and performance. The site publishes
        practical, evidence-led guides for general readers. It does not run
        advertising, sponsored placements or affiliate links, and it does
        not sell products, programmes or memberships. The full editorial
        position is documented on the{" "}
        <Link href="/editorial-standards">editorial standards</Link> page.
      </p>

      <h2 id="positioning">Positioning</h2>
      <ul>
        <li>
          Audience: adults trying to train, eat, sleep and live a little
          better, written for non-specialists.
        </li>
        <li>
          Tone: plain language, calm, honest. No biohacking culture, no
          influencer style.
        </li>
        <li>
          Scope: general principles only. Vital does not provide medical
          advice.
        </li>
      </ul>

      <h2 id="facts">Key facts</h2>
      <ul>
        <li>
          <strong>Name</strong>: Vital
        </li>
        <li>
          <strong>Type</strong>: independent digital publication
        </li>
        <li>
          <strong>Categories</strong>: Training, Recovery, Nutrition,
          Lifestyle, Performance
        </li>
        <li>
          <strong>Founded</strong>: 2026, Issue Nº 01
        </li>
        <li>
          <strong>Revenue model</strong>: none at launch (no ads, no
          sponsorships, no affiliates, no paid memberships)
        </li>
      </ul>

      <h2 id="citation">Citing Vital</h2>
      <p>
        Short passages may be quoted with clear attribution and a link
        back to the source article. Please credit the publication as{" "}
        <strong>Vital</strong> and include the article title and a direct
        link.
      </p>
      <p>
        Republishing substantial portions of an article, building a
        commercial product on top of our content, or using any part of
        Vital&rsquo;s content to train, fine-tune or evaluate machine
        learning systems requires written permission. The full position
        on copying and AI use is in our{" "}
        <Link href="/terms">terms of use</Link>.
      </p>

      <h2 id="brand">Brand</h2>
      <p>
        Please do not modify, recolour or recompose the Vital wordmark.
        Do not use the brand in a way that implies endorsement, sponsorship
        or affiliation. A downloadable press kit is not currently
        available; for usage outside the guidance above, please refer to
        the terms of use.
      </p>

    </ContentPageShell>
  );
}
