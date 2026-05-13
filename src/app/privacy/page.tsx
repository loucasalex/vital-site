import type { Metadata } from "next";
import Link from "next/link";

import { LegalPageShell } from "@/components/LegalPageShell";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

const LAST_UPDATED_ISO = "2026-05-13";
const LAST_UPDATED_LABEL = "13 May 2026";

const SITE_DESCRIPTION =
  "How Vital handles the limited information collected when you read our guides on training, recovery, nutrition, lifestyle and performance.";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy policy",
    description: SITE_DESCRIPTION,
    type: "article",
    url: "/privacy",
  },
  twitter: {
    card: "summary",
    title: "Privacy policy",
    description: SITE_DESCRIPTION,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy policy"
      lead="Vital is a publication, not a product. We do not run ads, we do not sell anything, and we do not have user accounts. This page explains the limited information we collect when you read."
      lastUpdatedISO={LAST_UPDATED_ISO}
      lastUpdatedLabel={LAST_UPDATED_LABEL}
    >
      <p>
        Vital (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) publishes
        practical guides on training, recovery, nutrition, lifestyle and
        performance. This policy explains what information we collect when you
        visit our website, why, and what choices you have. It is written in
        plain language because we publish in plain language.
      </p>

      <div className="callout">
        <strong>In one sentence</strong>
        We use anonymous Google Analytics to count visits and see which guides
        people read. We do not run advertising, sell data, or hold any personal
        information about you, because we never ask for it.
      </div>

      <h2 id="what-we-collect">What we collect</h2>
      <p>
        The only data we collect is anonymous usage data through Google
        Analytics 4, including:
      </p>
      <ul>
        <li>Pages you view and the order you view them in.</li>
        <li>
          Approximate location at the country or region level, based on your IP
          address. We do not store the IP itself.
        </li>
        <li>Device type, browser and operating system.</li>
        <li>How you arrived at the site, for example a search engine or a direct link.</li>
        <li>
          Aggregate engagement signals such as time on page and scroll depth.
        </li>
      </ul>
      <p>
        We do not collect names, email addresses, phone numbers, payment
        details, health information or any other personal information, because
        we do not ask for them. There are no accounts, no payments, no
        newsletter, and no user uploads on this site.
      </p>

      <h2 id="cookies">Cookies</h2>
      <p>
        Cookies are small text files stored in your browser. We use a small set
        of cookies set by Google Analytics:
      </p>
      <ul>
        <li>
          <strong>_ga</strong>: distinguishes one anonymous visitor from
          another. Retained for up to two years.
        </li>
        <li>
          <strong>_ga_*</strong>: stores session state for a single Google
          Analytics property. Retained for up to two years.
        </li>
        <li>
          <strong>vital-cookie-consent</strong>: a first-party preference we set
          to remember whether you accepted or rejected analytics, so we do not
          ask again on every visit.
        </li>
      </ul>
      <p>
        We do not use cookies for advertising, retargeting or cross-site
        tracking.
      </p>

      <h2 id="legal-basis">Why we process this data</h2>
      <p>
        We process anonymous analytics data to understand which guides resonate,
        spot broken pages, and decide what to publish next. For readers in the
        UK and the EU, the legal basis is your consent (UK GDPR and GDPR Art.
        6(1)(a)), recorded through the cookie banner on your first visit.
      </p>

      <h2 id="sharing">Who has access to it</h2>
      <p>
        Analytics data is processed by Google LLC and the relevant Google
        affiliates as our data processor. Google may transfer this data
        internationally, including to the United States, under appropriate
        safeguards such as the EU-US Data Privacy Framework and the UK Data
        Bridge. We do not share data with any other third parties.
      </p>

      <h2 id="your-choices">Your choices</h2>
      <ul>
        <li>
          Use the cookie banner on your first visit to accept or reject
          analytics. Your choice is remembered locally in your browser.
        </li>
        <li>
          To change your decision later, clear cookies and site data for
          this site in your browser settings. The banner will then appear
          again on your next visit.
        </li>
        <li>
          Install the official{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            rel="noreferrer noopener"
            target="_blank"
          >
            Google Analytics opt-out
          </a>{" "}
          browser add-on to block Google Analytics everywhere.
        </li>
      </ul>
      <p>
        If you are based in the UK, the EU, or another jurisdiction with similar
        data protection laws, you have rights to access, correct, delete or
        restrict processing of your personal data. Because we do not knowingly
        hold any personal data about individual readers ourselves, these
        rights are exercised against Google as the data processor for the
        anonymous analytics described above. You can manage or delete your
        Google data directly from your Google account at{" "}
        <a
          href="https://myactivity.google.com/myactivity"
          rel="noreferrer noopener"
          target="_blank"
        >
          myactivity.google.com
        </a>
        .
      </p>

      <h2 id="children">Children</h2>
      <p>
        Vital is written for adults. We do not knowingly collect information
        from anyone under 16. Because we do not hold personal information
        ourselves, there is nothing held on this site to delete on request.
      </p>

      <h2 id="security">Security and retention</h2>
      <p>
        Because we do not hold personal information ourselves, there is little
        to lose. Analytics data is retained by Google for the period configured
        on our property (currently 14 months) before being automatically
        deleted.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be
        reflected in the &ldquo;last updated&rdquo; date at the top of the
        page. Continuing to use the site after a change means you accept the
        updated version.
      </p>

      <h2 id="related">Related</h2>
      <p>
        For the full terms that govern your use of this site, see our{" "}
        <Link href="/terms">terms of use</Link>. For how we research,
        source and correct guides, see our{" "}
        <Link href="/editorial-standards">editorial standards</Link>.
      </p>

      <MedicalDisclaimer variant="prose" />
    </LegalPageShell>
  );
}
