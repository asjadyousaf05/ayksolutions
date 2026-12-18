import type { Metadata } from "next";
import Link from "next/link";
import { businessIdentity } from "@/data/businessIdentity";
import "../inner.css";
import "../markets.css";
export const metadata: Metadata = {
  title: "Terms and Conditions | Novalix",
  description: "Terms and conditions governing the use of the Novalix website and services.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.novalix.tech/terms/" },
};

const lastUpdated = "July 2026";

export default function TermsPage() {
  return (
    <div className="nvx inner legal">
      <header className="in-hero light legal-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Legal</span>
          </nav>
          <p className="eyebrow">Legal</p>
          <h1>Terms and Conditions</h1>
          <p className="updated">
            Last updated · <b>{lastUpdated}</b>
          </p>
        </div>
      </header>
      <section style={{ paddingTop: 24 }}>
        <div className="wrap legal-grid">
          <nav className="legal-toc" aria-label="Contents">
            <p className="eyebrow">Contents</p>
            <ol>
              <li>
                <a href="#s1">
                  <i>01</i>About These Terms
                </a>
              </li>
              <li>
                <a href="#s2">
                  <i>02</i>Use of the Website
                </a>
              </li>
              <li>
                <a href="#s3">
                  <i>03</i>Intellectual Property
                </a>
              </li>
              <li>
                <a href="#s4">
                  <i>04</i>Service Enquiries
                </a>
              </li>
              <li>
                <a href="#s5">
                  <i>05</i>Limitation of Liability
                </a>
              </li>
              <li>
                <a href="#s6">
                  <i>06</i>Governing Law
                </a>
              </li>
              <li>
                <a href="#s7">
                  <i>07</i>Changes
                </a>
              </li>
              <li>
                <a href="#s8">
                  <i>08</i>Contact
                </a>
              </li>
            </ol>
          </nav>
          <div className="prose">
            <section className="legal-sec" id="s1">
              <h2>1. About These Terms</h2>
              <p>
                These terms govern your use of the {businessIdentity.name} website at{" "}
                <a href={businessIdentity.website}>{businessIdentity.website}</a>. By using our
                website, you accept these terms. If you do not accept them, please do not use the
                website.
              </p>
            </section>

            <section className="legal-sec" id="s2">
              <h2>2. Use of the Website</h2>
              <p>
                You may use this website for lawful purposes only. You must not misuse the website,
                attempt to gain unauthorised access to any part of it, or transmit any harmful
                content.
              </p>
            </section>

            <section className="legal-sec" id="s3">
              <h2>3. Intellectual Property</h2>
              <p>
                All content on this website — including text, design, graphics and code — is the
                intellectual property of {businessIdentity.name} unless otherwise stated. You may
                not reproduce any content without written permission.
              </p>
            </section>

            <section className="legal-sec" id="s4">
              <h2>4. Service Enquiries</h2>
              <p>
                Submitting a contact form or enquiry does not constitute a contract. A project
                engagement begins only when both parties have agreed to a written scope, timeline
                and payment terms.
              </p>
            </section>

            <section className="legal-sec" id="s5">
              <h2>5. Limitation of Liability</h2>
              <p>
                To the extent permitted by law, {businessIdentity.name} is not liable for any
                indirect or consequential losses arising from use of this website or any information
                contained within it.
              </p>
            </section>

            <section className="legal-sec" id="s6">
              <h2>6. Governing Law</h2>
              <p>
                These terms are governed by the laws of Belgium. Any disputes shall be subject to
                the exclusive jurisdiction of the Belgian courts.
              </p>
            </section>

            <section className="legal-sec" id="s7">
              <h2>7. Changes</h2>
              <p>
                We reserve the right to update these terms at any time. Continued use of the website
                after changes are published constitutes acceptance of the updated terms.
              </p>
            </section>

            <section className="legal-sec" id="s8">
              <h2>8. Contact</h2>
              <p>
                For questions about these terms:{" "}
                <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
                {" — "}
                {businessIdentity.streetAddress}, {businessIdentity.postalCode}{" "}
                {businessIdentity.cityFr}, {businessIdentity.country}.
              </p>
            </section>
            <div className="legal-back">
              <Link href="/">← Back to Home</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
