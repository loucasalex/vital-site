import type { Metadata } from "next";
import Link from "next/link";

import { ContentPageShell } from "@/components/ContentPageShell";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

const STANDARDS_DESCRIPTION =
  "How Vital researches, writes, sources, corrects and updates its guides on training, recovery, nutrition, lifestyle and performance.";

export const metadata: Metadata = {
  title: "Editorial standards",
  description: STANDARDS_DESCRIPTION,
  alternates: { canonical: "/editorial-standards" },
  openGraph: {
    title: "Editorial standards",
    description: STANDARDS_DESCRIPTION,
    type: "article",
    url: "/editorial-standards",
  },
  twitter: {
    card: "summary",
    title: "Editorial standards",
    description: STANDARDS_DESCRIPTION,
  },
};

export default function EditorialStandardsPage() {
  return (
    <ContentPageShell
      eyebrow="How we work"
      title="Editorial standards."
      lead="Health content lives or dies on trust. This page is our open record of how we research, write, source, correct and update everything you read on Vital."
    >
      <p>
        We treat health writing as a serious responsibility. Our guides
        describe practices that real people use to train, eat and recover,
        and inaccurate information has real consequences. The standards
        below are how we try to earn your time.
      </p>

      <MedicalDisclaimer variant="prose" />

      <h2 id="sourcing">Sourcing</h2>
      <p>
        Where possible, we cite peer-reviewed research, recognised
        professional guidelines (for example from the World Health
        Organization, NICE, the American College of Sports Medicine and
        equivalent bodies), and textbooks written by domain experts.
      </p>
      <ul>
        <li>
          We prefer systematic reviews and meta-analyses over single
          studies, and acknowledge when the evidence base is thin.
        </li>
        <li>
          We do not treat a single influential study as settled science.
        </li>
        <li>
          Where a topic is contested, we say so and explain the main
          positions rather than pick a side for clicks.
        </li>
      </ul>

      <h2 id="independence">Independence</h2>
      <ul>
        <li>
          Vital is independent. It is not owned by, funded by or affiliated
          with any supplement brand, training platform, medical device
          manufacturer or pharmaceutical company.
        </li>
        <li>
          We do not run sponsored placements, native advertising, or paid
          product reviews. If that ever changes, the change will be
          announced clearly on this page before any sponsored content
          appears.
        </li>
        <li>
          We do not currently use affiliate links. If we add them in
          future, they will be disclosed at the top of every article that
          contains them.
        </li>
      </ul>

      <h2 id="authorship">Authorship and review</h2>
      <p>
        Every article is written and reviewed by a member of the editorial
        team. The author is shown on each guide. When we work with subject
        matter experts (for example clinicians, registered dietitians or
        coaches), their contribution is credited inline.
      </p>

      <h2 id="ai-policy">Use of AI in our process</h2>
      <p>
        We are transparent about how we use AI tools.
      </p>
      <ul>
        <li>
          Editors may use AI assistants to brainstorm structure, summarise
          source material, check spelling and grammar, or suggest
          rephrasings.
        </li>
        <li>
          AI is never the sole source of any claim in a guide. Every claim
          is traced back to a human-readable source by a human editor.
        </li>
        <li>
          We do not publish wholesale AI-generated articles.
        </li>
        <li>
          We do not allow third parties to use our content to train, fine
          tune or evaluate machine learning systems without written
          permission.
        </li>
      </ul>

      <h2 id="corrections">Corrections policy</h2>
      <p>
        We will make mistakes. When we do, we want to fix them quickly and
        be obvious about it.
      </p>
      <ul>
        <li>
          Typos and minor factual fixes are made silently and reflected in
          the article&rsquo;s &ldquo;last updated&rdquo; date.
        </li>
        <li>
          Substantive corrections (a changed claim, recommendation, dose or
          interpretation) are noted at the bottom of the article with the
          date and a short description of what changed.
        </li>
        <li>
          Articles that we no longer stand behind are retracted rather than
          quietly deleted, and the retraction reason is shown in their
          place.
        </li>
      </ul>

      <h2 id="updates">Updates</h2>
      <p>
        Health science moves slowly, but it does move. We periodically
        review our guides as new evidence emerges, especially in fast
        moving areas. Each article carries a &ldquo;last updated&rdquo;
        date so you know when it was last looked at by an editor.
      </p>

      <h2 id="scope">Scope and limits</h2>
      <p>
        Our guides describe general principles for healthy adults. They are
        not personalised to any individual. They are not a substitute for a
        clinical assessment by a qualified healthcare professional, and
        nothing on Vital should be treated as medical advice. For the full
        position, see our <Link href="/terms">terms of use</Link>.
      </p>

    </ContentPageShell>
  );
}
