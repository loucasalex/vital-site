import type { Metadata } from "next";
import Link from "next/link";

import { LegalPageShell } from "@/components/LegalPageShell";

const LAST_UPDATED_ISO = "2026-05-13";
const LAST_UPDATED_LABEL = "13 May 2026";

const TERMS_DESCRIPTION =
  "The terms that govern your use of Vital, including the important note that nothing on this site is medical advice.";

export const metadata: Metadata = {
  title: "Terms of use",
  description: TERMS_DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of use",
    description: TERMS_DESCRIPTION,
    type: "article",
    url: "/terms",
  },
  twitter: {
    card: "summary",
    title: "Terms of use",
    description: TERMS_DESCRIPTION,
  },
};

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Terms of use"
      lead="By reading Vital you agree to these terms. They are short on purpose. The most important section is the one about medical advice, which we recommend reading first."
      lastUpdatedISO={LAST_UPDATED_ISO}
      lastUpdatedLabel={LAST_UPDATED_LABEL}
    >
      <p>
        These terms govern your use of the Vital website. By visiting, reading
        or sharing content from this site, you agree to these terms. If you do
        not agree, please stop using the site.
      </p>

      <div className="callout">
        <strong>Important: this is not medical advice</strong>
        Vital publishes general, evidence-led guides for healthy adults.
        Nothing on this site is medical advice, diagnosis or treatment. We do
        not know your individual health history. Before changing how you
        train, eat, sleep, or take any medication or supplement, speak to a
        qualified healthcare professional. If you have or suspect a medical
        condition, see a doctor. If you are experiencing a medical emergency,
        contact your local emergency services.
      </div>

      <h2 id="about-the-site">What this site is</h2>
      <p>
        Vital is an independent editorial publication covering training,
        recovery, nutrition, lifestyle and performance. The site is free to
        read. There are no accounts, no payments, no newsletter, and no user
        uploads. We do not run sponsored placements.
      </p>

      <h2 id="not-medical-advice">Health, fitness and nutrition content</h2>
      <p>
        The guides on this site describe general principles, common practices
        and the research we have read while writing them. They are not
        personalised to you. Individual results vary. Information that is
        accurate in general may be wrong for your specific situation,
        condition, medication or training history.
      </p>
      <p>
        You are responsible for any decisions you make based on what you read
        here. Where a guide discusses exercise, supplementation, diet or
        recovery practices, treat it as a starting point for further reading
        and conversation with a qualified professional, not as a prescription.
      </p>

      <h2 id="intellectual-property">Intellectual property</h2>
      <p>
        All text, photography, illustration and design on this site is owned
        by Vital or our licensors and is protected by copyright and related
        rights. You may:
      </p>
      <ul>
        <li>Read the site for personal, non-commercial use.</li>
        <li>Share links to our work freely.</li>
        <li>
          Quote short passages with clear attribution and a link back to the
          original article.
        </li>
      </ul>
      <p>You may not, without our written permission:</p>
      <ul>
        <li>
          Copy substantial portions of our content for commercial use,
          republication or distribution.
        </li>
        <li>
          Use our content (in whole or in part) to train, fine-tune or evaluate
          machine learning models or other artificial intelligence systems.
        </li>
        <li>
          Reproduce our brand name, logo or visual identity in a way that
          implies endorsement or affiliation.
        </li>
      </ul>

      <h2 id="acceptable-use">Acceptable use</h2>
      <p>By using the site you agree not to:</p>
      <ul>
        <li>
          Attempt to gain unauthorised access to any part of the site, its
          systems, or accounts associated with it.
        </li>
        <li>
          Interfere with the operation of the site or scrape it in a way that
          places unreasonable load on our infrastructure.
        </li>
        <li>Use the site for any unlawful purpose.</li>
      </ul>

      <h2 id="no-warranties">No warranties</h2>
      <p>
        The site is provided on an &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo; basis. We do our best to write accurately and update
        our guides over time, but we make no warranties or representations
        about completeness, accuracy, reliability, fitness for a particular
        purpose, or that the site will be available without interruption or
        error.
      </p>

      <h2 id="limitation-of-liability">Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Vital and its contributors are
        not liable for any direct, indirect, incidental, consequential or
        punitive damages arising from your use of the site or any decisions
        you make based on its content, including any health, fitness,
        training, dietary or financial outcomes.
      </p>
      <p>
        Nothing in these terms excludes any liability that cannot be excluded
        under applicable law, including liability for death or personal injury
        caused by our negligence.
      </p>

      <h2 id="external-links">External links</h2>
      <p>
        We sometimes link to studies, books, products or other websites. We do
        not control those resources and are not responsible for their content,
        accuracy or availability. A link is not an endorsement.
      </p>

      <h2 id="privacy">Privacy</h2>
      <p>
        We collect very little data when you use the site. Read our{" "}
        <Link href="/privacy">privacy policy</Link> for the details.
      </p>

      <h2 id="changes">Changes to these terms</h2>
      <p>
        We may update these terms from time to time. Material changes will be
        reflected in the &ldquo;last updated&rdquo; date at the top of the
        page. Continuing to use the site after a change means you accept the
        updated version.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href="mailto:hello@vital.example.com">hello@vital.example.com</a>.
      </p>
    </LegalPageShell>
  );
}
