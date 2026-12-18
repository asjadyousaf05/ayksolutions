import type { Metadata } from "next";
import Link from "next/link";
import { businessIdentity } from "@/data/businessIdentity";
import "../inner.css";
import "../markets.css";
export const metadata: Metadata = {
  title: "Cookie Policy | Novalix",
  description: "Cookie policy for Novalix website — what cookies we use and how to manage them.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.novalix.tech/cookies/" },
};

const lastUpdated = "July 2026";

export default function CookiePolicyPage() {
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
          <h1>Cookie Policy</h1>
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
                  <i>01</i>What Are Cookies?
                </a>
              </li>
              <li>
                <a href="#s2">
                  <i>02</i>How We Use Cookies
                </a>
              </li>
              <li>
                <a href="#s3">
                  <i>03</i>Managing Cookies
                </a>
              </li>
              <li>
                <a href="#s4">
                  <i>04</i>Third-Party Cookies
                </a>
              </li>
              <li>
                <a href="#s5">
                  <i>05</i>Contact
                </a>
              </li>
            </ol>
          </nav>
          <div className="prose">
            <section className="legal-sec" id="s1">
              <h2>1. What Are Cookies?</h2>
              <p>
                Cookies are small text files placed on your device by a website. They are widely
                used to make websites work, improve user experience and provide information to
                website owners.
              </p>
            </section>

            <section className="legal-sec" id="s2">
              <h2>2. How We Use Cookies</h2>
              <p>
                {businessIdentity.name} uses the following categories of cookies on{" "}
                <a href={businessIdentity.website}>{businessIdentity.website}</a>:
              </p>

              <div>
                <div>
                  <h3>Essential Cookies</h3>
                  <p>Required for the website to function. These cannot be disabled.</p>
                </div>
                <div>
                  <h3>Analytics Cookies</h3>
                  <p>
                    Used to understand how visitors use the website (e.g. pages visited, time on
                    site). We may use Google Analytics for this purpose. This data is anonymised or
                    pseudonymised wherever possible.
                  </p>
                </div>
                <div>
                  <h3>Functional Cookies</h3>
                  <p>
                    Used to remember your preferences (e.g. language). These improve your experience
                    but are not strictly required.
                  </p>
                </div>
              </div>
            </section>

            <section className="legal-sec" id="s3">
              <h2>3. Managing Cookies</h2>
              <p>
                You can control and delete cookies through your browser settings. Note that
                disabling cookies may affect website functionality. For more information, visit{" "}
                <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer">
                  aboutcookies.org
                </a>
                .
              </p>
            </section>

            <section className="legal-sec" id="s4">
              <h2>4. Third-Party Cookies</h2>
              <p>
                Third-party services embedded in our website (such as Google Analytics) may set
                their own cookies. These are subject to the respective third party&apos;s privacy
                policy.
              </p>
            </section>

            <section className="legal-sec" id="s5">
              <h2>5. Contact</h2>
              <p>
                Questions about our use of cookies?{" "}
                <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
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
