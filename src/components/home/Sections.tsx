/**
 * Lower homepage sections: why, process, technologies, insights, FAQ, CTA.
 * Copy and class names come from the approved preview
 * (novalix-software-house-v7.html ~1041-1212); the CSS lives scoped under
 * `.nvx`, so these components have to render inside that wrapper.
 *
 * This file stays on the server on purpose. Insights reads
 * src/data/posts.ts, whose entries carry full blog bodies, and a client
 * component would ship all of that to every visitor. The two sections that
 * need state — the technology tabs and the FAQ accordion — live in
 * SectionsInteractive.tsx and get re-exported below, while reveals, heading
 * fill and the process highlight run through the client MotionSection
 * wrapper in motion-lower.tsx. Elements carry `data-rv` rather than the
 * preview's `.rv` class, because the CSS hides `.rv` until JS reveals it;
 * the effect adds the real class only when it knows it can finish the job.
 */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { businessIdentity } from "@/data/businessIdentity";
import { posts } from "@/data/posts";
import { ArrowUpRightIcon, Chip, MotionSection } from "./motion-lower";

export { Faq, Technologies } from "./SectionsInteractive";

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

/* ------------------------------------------------------------------ */
/* Why Novalix                                                         */
/* ------------------------------------------------------------------ */

const WHY_CELLS = [
  {
    title: "We run our own software",
    text: "Dine3D serves real restaurants, so uptime, offline sync and support aren't theory for us. That discipline goes into every client build.",
  },
  {
    title: "SEO isn't an add-on",
    text: "Service pages, local structure and regular blogs are planned before design starts, because a beautiful site nobody finds is an expensive brochure.",
  },
  {
    title: "Honest numbers only",
    text: "No invented client counts, no guaranteed first place on Google. If something won't work for your market, we'll say so before you pay for it.",
  },
  {
    title: "Built for your market",
    text: "Arabic-ready layouts and WhatsApp-first enquiries for Saudi and the Emirates, suburb pages for Australia, multilingual structure for Belgium.",
  },
  {
    title: "You own everything",
    text: "Your domain, your content, your code and your analytics. We hand over the keys and show you how to use them.",
  },
  {
    title: "We stay after launch",
    text: "Blogs, updates, backups and small improvements every month — the part most agencies skip, and the part that actually compounds.",
  },
];

export function WhyNovalix() {
  return (
    <MotionSection className="why on-dark" id="why">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-rv>
              Why Novalix
            </p>
            <h2 className="fill">Small enough to care. Experienced enough to ship.</h2>
          </div>
          <p data-rv style={{ color: "var(--muted-dark)" }}>
            You&apos;ll talk to the people building your project, not an account manager relaying
            messages to them.
          </p>
        </div>
        <div className="why-photo" data-rv="scale">
          <Image
            src="/home/office-interior.jpg"
            alt="A modern software office"
            width={2048}
            height={1152}
            sizes="(max-width: 920px) 100vw, 1330px"
          />
        </div>
        <div className="why-grid">
          {WHY_CELLS.map((cell, i) => (
            <div className="why-cell" data-rv style={delay((i % 3) * 70)} key={cell.title}>
              <span className="no">/ {`0${i + 1}`.slice(-2)}</span>
              <h3>{cell.title}</h3>
              <p>{cell.text}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    title: "We learn how you win customers",
    text: "A short call about your services, your area and where enquiries come from today. We look at what your competitors rank for, then tell you plainly what's worth building and what isn't.",
    outcome: "You get: a clear plan and a fixed scope",
  },
  {
    title: "You approve a real design",
    text: "Not a mood board — your homepage, with your services and your words in it, on desktop and phone. You tell us what feels wrong and we fix it before a line of production code exists.",
    outcome: "You get: a clickable preview to react to",
  },
  {
    title: "We build it fast, and build it to rank",
    text: "Clean code, compressed images, a page for every service, structured data Google understands, and forms that land in your inbox and WhatsApp. Speed is tested, not promised.",
    outcome: "You get: a staging link you can check any time",
  },
  {
    title: "Launch, then keep compounding",
    text: "We connect Analytics and Search Console, submit the sitemap, and verify the live site page by page. After that, regular blogs and small improvements keep new customers arriving.",
    outcome: "You get: a live site, plus monthly growth work",
  },
];

export function Process() {
  return (
    <MotionSection id="process">
      <div className="wrap">
        <div className="proc-grid">
          <div className="proc-left">
            <p className="eyebrow" data-rv>
              How we work
            </p>
            <h2 className="fill">You see the design before you commit to the build.</h2>
            <p data-rv>
              Most projects go wrong because the client sees the website for the first time when
              it&apos;s finished. We work in the open, in stages you can approve.
            </p>
            <Link className="btn btn-line" data-rv href="/contact/">
              Start with stage one <Chip />
            </Link>
            <div className="proc-photo" data-rv="scale">
              <Image
                src="/home/process-workshop.jpg"
                alt="Reviewing website wireframes together at a table"
                width={1100}
                height={733}
                sizes="(max-width: 920px) 100vw, 540px"
                loading="lazy"
              />
            </div>
          </div>
          {/* data-step: the number turns red while the step crosses the
              middle of the screen (IntersectionObserver in motion-lower). */}
          <div>
            {STEPS.map((step, i) => (
              <div className="step" data-rv data-step key={step.title}>
                <span className="no">{`0${i + 1}`.slice(-2)}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="out">
                    <i aria-hidden="true" />
                    {step.outcome}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

/* ------------------------------------------------------------------ */
/* Insights — real posts, newest first                                 */
/* ------------------------------------------------------------------ */

/**
 * Covers are matched by slug so a new daily post can't inherit a picture of
 * the wrong subject. Anything unmapped falls back to the office photo rather
 * than rendering a broken card; add a line here when a post gets its own
 * cover in /public/home/.
 */
const COVERS: Record<string, { src: string; alt: string }> = {
  "how-much-does-a-small-business-website-cost-in-belgium": {
    src: "/home/insight-cost.jpg",
    alt: "A small business owner planning a website in a cafe",
  },
  "how-to-get-your-belgian-business-found-on-google": {
    src: "/home/insight-google.jpg",
    alt: "A customer finding a local business on their phone at dusk",
  },
  "five-signs-your-website-is-costing-you-customers": {
    src: "/home/insight-customers.jpg",
    alt: "A customer waiting on a slow website",
  },
};
const FALLBACK_COVER = { src: "/home/office-interior.jpg", alt: "A modern software office" };

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "2026-12-18" → "18 DEC 2026", parsed by hand so a timezone can't shift the day. */
function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day || month < 1 || month > 12) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** "6 min read" → "6 MIN"; anything unexpected passes through uppercased. */
function formatReadTime(readTime: string): string {
  const minutes = readTime.match(/\d+/)?.[0];
  return minutes ? `${minutes} MIN` : readTime.toUpperCase();
}

export function Insights() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <MotionSection id="insights">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-rv>
              Insights
            </p>
            <h2 className="fill">What we tell our own clients, written down.</h2>
          </div>
          <Link className="btn btn-line" data-rv href="/insights/">
            All articles <Chip />
          </Link>
        </div>
        <div className="ins-grid">
          {latest.map((post, i) => {
            const cover = COVERS[post.slug] ?? FALLBACK_COVER;
            return (
              <Link
                className="post"
                data-rv
                style={delay(i * 80)}
                href={`/insights/${post.slug}/`}
                key={post.slug}
              >
                <div className="cover">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={1100}
                    height={733}
                    sizes="(max-width: 920px) 100vw, 430px"
                    loading="lazy"
                  />
                  <span className="cat">{post.category}</span>
                </div>
                <div className="bd">
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <div className="foot">
                    <span>
                      <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
                      {formatReadTime(post.readTime)}
                    </span>
                    <span className="arr">
                      <ArrowUpRightIcon size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                         */
/* ------------------------------------------------------------------ */

export function ContactCta() {
  return (
    <MotionSection className="cta-sec" id="contact">
      <div className="wrap">
        <div className="cta" data-rv="scale">
          <div className="cta-bg" aria-hidden="true">
            <Image
              src="/home/hero-team.jpg"
              alt=""
              width={2048}
              height={1152}
              sizes="(max-width: 920px) 100vw, 1330px"
              loading="lazy"
            />
          </div>
          <div className="glow" aria-hidden="true" />
          <div className="cta-in">
            <div>
              <p className="eyebrow">Free homepage concept</p>
              <h2>
                See your new website
                <br />
                <span className="dim">before you pay for it.</span>
              </h2>
              <p>
                Tell us what you sell and where your customers are. We&apos;ll design a real concept
                for your homepage — your services, your market, your words — and you decide from
                something you can actually look at.
              </p>
            </div>
            <div className="cta-actions">
              <a
                className="btn btn-red"
                href={businessIdentity.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us <Chip />
              </a>
              <a
                className="btn btn-ghost"
                href={`mailto:${businessIdentity.email}?subject=Free%20homepage%20concept`}
              >
                {businessIdentity.email} <Chip />
              </a>
              <small>
                No obligation, and no pressure if the concept isn&apos;t for you. Prefer a form?{" "}
                <Link
                  href="/contact/"
                  style={{ textDecoration: "underline", textUnderlineOffset: 3 }}
                >
                  Use the contact page
                </Link>
                .
              </small>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

/* Short aliases, in case the page assembly prefers the section names. */
export { WhyNovalix as Why, ContactCta as Cta };
export { Technologies as Tech } from "./SectionsInteractive";
