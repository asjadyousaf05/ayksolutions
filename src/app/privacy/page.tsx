import type { Metadata } from "next";
import Link from "next/link";
import { businessIdentity } from "@/data/businessIdentity";
import "../inner.css";
import "../markets.css";
export const metadata: Metadata = {
  title: "Privacy Policy | Novalix",
  description: "Privacy policy for Novalix — how we collect, use and protect personal data.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.novalix.tech/privacy/" },
};

const lastUpdated = "July 2026";

export default function PrivacyPolicyPage() {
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
          <h1>Privacy Policy</h1>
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
                  <i>01</i>Who We Are
                </a>
              </li>
              <li>
                <a href="#s2">
                  <i>02</i>What Data We Collect
                </a>
              </li>
              <li>
                <a href="#s3">
                  <i>03</i>How We Use Your Data
                </a>
              </li>
              <li>
                <a href="#s4">
                  <i>04</i>Legal Basis for Processing (GDPR)
                </a>
              </li>
              <li>
                <a href="#s5">
                  <i>05</i>Data Retention
                </a>
              </li>
              <li>
                <a href="#s6">
                  <i>06</i>Cookies
                </a>
              </li>
              <li>
                <a href="#s7">
                  <i>07</i>Your Rights
                </a>
              </li>
              <li>
                <a href="#s8">
                  <i>08</i>Third-Party Services
                </a>
              </li>
              <li>
                <a href="#s9">
                  <i>09</i>Changes to This Policy
                </a>
              </li>
              <li>
                <a href="#s10">
                  <i>10</i>Contact
                </a>
              </li>
            </ol>
          </nav>
          <div className="prose">
            <section className="legal-sec" id="s1">
              <h2>1. Who We Are</h2>
              <p>
                {businessIdentity.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates
                the website <a href={businessIdentity.website}>{businessIdentity.website}</a>.
              </p>
              <p>
                Business contact address: {businessIdentity.streetAddress},{" "}
                {businessIdentity.postalCode} {businessIdentity.cityFr}, {businessIdentity.country}.
              </p>
              <p>
                Email: <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
              </p>
            </section>

            <section className="legal-sec" id="s2">
              <h2>2. What Data We Collect</h2>
              <p>We may collect the following data when you use our website or contact us:</p>
              <ul>
                <li>Name and email address (when you submit a contact form or enquiry)</li>
                <li>Phone number (if provided voluntarily)</li>
                <li>Business name and website URL (if provided)</li>
                <li>Message content submitted through our contact form</li>
                <li>
                  Technical data: IP address, browser type, pages visited, time on site (via
                  analytics tools)
                </li>
              </ul>
            </section>

            <section className="legal-sec" id="s3">
              <h2>3. How We Use Your Data</h2>
              <p>We use personal data to:</p>
              <ul>
                <li>Respond to enquiries and quotation requests</li>
                <li>Communicate project updates with clients</li>
                <li>Improve the performance and content of our website</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p>
                We do not sell, trade or rent your personal data to any third party. We do not use
                your data for automated decision-making or profiling.
              </p>
            </section>

            <section className="legal-sec" id="s4">
              <h2>4. Legal Basis for Processing (GDPR)</h2>
              <p>
                For users in the European Economic Area (including Belgium), we process personal
                data on the following legal bases:
              </p>
              <ul>
                <li>
                  <strong>Consent:</strong> when you submit a contact form
                </li>
                <li>
                  <strong>Legitimate interests:</strong> for website analytics and service
                  improvement
                </li>
                <li>
                  <strong>Contractual necessity:</strong> to deliver agreed services to clients
                </li>
              </ul>
            </section>

            <section className="legal-sec" id="s5">
              <h2>5. Data Retention</h2>
              <p>
                We retain contact enquiry data for no longer than three years unless a continuing
                client relationship requires longer retention. Analytics data is anonymised and
                retained according to the applicable analytics platform settings.
              </p>
            </section>

            <section className="legal-sec" id="s6">
              <h2>6. Cookies</h2>
              <p>
                This website may use cookies for analytics and performance purposes. See our{" "}
                <Link href="/cookies">Cookie Policy</Link> for full details.
              </p>
            </section>

            <section className="legal-sec" id="s7">
              <h2>7. Your Rights</h2>
              <p>Under GDPR (and equivalent legislation), you have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Withdraw consent at any time</li>
                <li>Lodge a complaint with the relevant data protection authority</li>
              </ul>
              <p>
                To exercise your rights, contact us at{" "}
                <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>.
              </p>
            </section>

            <section className="legal-sec" id="s8">
              <h2>8. Third-Party Services</h2>
              <p>
                We may use third-party tools such as Google Analytics. These services have their own
                privacy policies and may set cookies on your device.
              </p>
            </section>

            <section className="legal-sec" id="s9">
              <h2>9. Changes to This Policy</h2>
              <p>
                We may update this privacy policy periodically. Any material changes will be noted
                with an updated &quot;Last updated&quot; date at the top of this page.
              </p>
            </section>

            <section className="legal-sec" id="s10">
              <h2>10. Contact</h2>
              <p>
                For privacy questions or data requests, contact us at{" "}
                <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a> or write
                to us at {businessIdentity.streetAddress}, {businessIdentity.postalCode}{" "}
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
