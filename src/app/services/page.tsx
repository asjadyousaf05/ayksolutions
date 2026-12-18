/**
 * Services listing, restyled to the approved homepage theme.
 *
 * The particle canvas and the animated chart cards are gone, and with them
 * the numbers those cards carried: the data file's badges ("+99.8%",
 * "3.4x", "10x") and tooltips ("Top 1% Lighthouse", "Malware proof") were
 * never verified, so this page doesn't read them at all, the same call the
 * homepage accordion made. What each row says instead comes from
 * serviceContent.ts — the plain-terms heading as the lead, and the
 * outcomes a client actually gets as the checklist — with a short summary
 * written for this page so the listing doesn't repeat the detail intro
 * word for word. Slugs, order, titles and timelines stay in services.ts,
 * so the listing can't drift from the pages it links to.
 *
 * This is a server component now. Reveals and heading fill run through
 * MotionSection, and the hero is plain markup, so nothing above the fold
 * waits on JavaScript to be visible.
 */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { ContactCta } from "@/components/home/Sections";
import { servicePhotos } from "@/components/ServiceHeroVisual";
import { serviceContent } from "@/data/serviceContent";
import { services } from "@/data/services";
import "../inner.css";
import "./services.css";

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

/** Short names for the jump pills, and the row summary, keyed by slug. */
const ROW_COPY: Record<string, { short: string; link: string; body: string }> = {
  "custom-websites": {
    short: "Custom websites",
    link: "Explore custom websites",
    body: "A fast, mobile-first site with a clear page for every service and area you want to be found for, and a short enquiry form or WhatsApp button wherever a customer might decide. Design, build, search setup and launch are handled for you — and you own the code and content at the end.",
  },
  "web-apps": {
    short: "Web applications",
    link: "Explore web applications",
    body: "Client portals, booking systems and internal dashboards with logins and permissions, so the same information stops living in five spreadsheets. You review working demos as the build progresses, and your team gets training and an admin guide at handover.",
  },
  wordpress: {
    short: "WordPress",
    link: "Explore WordPress",
    body: "A custom theme with ready-made blocks for services, photos and calls to action, so your team can publish pages and blogs without touching code. Caching, backups and security hardening are set up before launch, not left as homework.",
  },
  "shopify-ecommerce": {
    short: "Shopify & e-commerce",
    link: "Explore e-commerce",
    body: "Clear products, honest delivery information and the payment options your customers expect, in a theme built around your brand rather than a generic template. We run test orders end to end before launch and train your team to run the store day to day.",
  },
  "custom-software": {
    short: "Custom software",
    link: "Explore custom software",
    body: "One system built around your process and connected to the tools you already rely on, starting with discovery and a written scope rather than code. At the end you own the source code, the documentation and the cloud accounts.",
  },
  inventory: {
    short: "Inventory",
    link: "Explore inventory",
    body: "Staff scan stock as it arrives, moves and leaves, so the dashboard matches the shelves across every location. Low-stock alerts prompt reordering in time, and your online store only sells what actually exists.",
  },
};

const process = [
  {
    title: "Discovery and scope",
    body: "Goals, users, risks and the exact first release — agreed up front, in writing, before anyone opens a design tool.",
    outcome: "You get: a clear plan and a fixed scope",
  },
  {
    title: "Design system and prototype",
    body: "You see the real flows and layouts, with your services and your words in them, while changes are still cheap.",
    outcome: "You get: a clickable preview to react to",
  },
  {
    title: "Weekly build cycles",
    body: "Working demos and short feedback loops, every week, so the project can't drift for long without you seeing it.",
    outcome: "You get: a staging link you can check any time",
  },
  {
    title: "Launch hardening",
    body: "Performance, SEO, accessibility, QA and handover docs. Speed is tested on the real pages, not promised in the abstract.",
    outcome: "You get: a live site, verified page by page",
  },
  {
    title: "Improve and support",
    body: "Monitoring, refinements and new features after launch — the part most agencies skip, and the part that compounds.",
    outcome: "You get: monthly growth work, not a goodbye",
  },
];

const serviceProof = [
  "Senior design and engineering",
  "Clear estimates before build",
  "Performance and SEO included",
  "Handover-ready documentation",
];

export default function ServicesPage() {
  return (
    <div className="nvx inner">
      {/* ---------- hero ---------- */}
      <header className="in-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">Services</span>
          </nav>
          <p className="eyebrow">Software services</p>
          <h1>
            Custom websites, web apps and business software.{" "}
            <span className="dim">Built to earn their keep.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              <b>We build tools for sales, stock and online growth,</b> tailored to your business
              rather than the other way around. Six services, one team, and honest advice about
              which one is actually worth your money.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact/">
                Scope a project <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/projects/">
                See our work <Chip />
              </Link>
            </div>
          </div>

          <div className="in-hero-media srv-hero-media">
            <Image
              src="/home/hero-screens.jpg"
              alt="Websites and dashboards open across a row of screens"
              width={2048}
              height={1152}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
          </div>

          <div className="srv-proof-head">
            <span className="k">What clients get</span>
            <b>Fewer surprises, better launches.</b>
          </div>
          <div className="srv-proof">
            {serviceProof.map((item, i) => (
              <div key={item}>
                <span className="no">/ {String(i + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ---------- the six services ---------- */}
      <MotionSection className="srv-sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                What we build
              </p>
              <h2 className="fill">Pick the problem. We&apos;ll bring the right build.</h2>
            </div>
            <p data-rv>
              Every service page explains, in plain terms, which everyday problems it solves and
              what your business gains — before it mentions a single technology.
            </p>
          </div>

          <nav className="srv-jump" aria-label="Jump to a service" data-rv>
            {services.map((service) => (
              <a key={service.slug} href={`#${service.slug}`}>
                {ROW_COPY[service.slug]?.short ?? service.title}
              </a>
            ))}
          </nav>

          <div className="srv-rows">
            {services.map((service, i) => {
              const content = serviceContent[service.slug];
              const photo = servicePhotos[service.slug];
              const href = `/services/${service.slug}/`;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className={i % 2 ? "srv-row flip" : "srv-row"}
                >
                  {photo ? (
                    <Link
                      className="srv-photo"
                      href={href}
                      data-rv="scale"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        width={1000}
                        height={1250}
                        sizes="(max-width: 860px) 100vw, 480px"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                      <span className="cap">{photo.caption}</span>
                    </Link>
                  ) : null}
                  <div data-rv>
                    <div className="srv-meta">
                      <span className="no">/ {String(i + 1).padStart(2, "0")}</span>
                      <span className="when">Timeline: {service.timeline}</span>
                    </div>
                    <h3>
                      <Link href={href}>{service.title}</Link>
                    </h3>
                    <p className="srv-lede">
                      {content ? <b>{content.introHeading}. </b> : null}
                      {ROW_COPY[service.slug]?.body ?? service.short}
                    </p>
                    {content ? (
                      <ul className="in-checks srv-checks">
                        {content.outcomes.map((outcome) => (
                          <li key={outcome.title}>{outcome.title}</li>
                        ))}
                      </ul>
                    ) : null}
                    <Link className="btn btn-dark" href={href}>
                      {ROW_COPY[service.slug]?.link ?? "Explore this service"} <Chip />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* ---------- delivery model ---------- */}
      <MotionSection className="in-mist srv-sec">
        <div className="wrap">
          <div className="proc-grid">
            <div className="proc-left">
              <p className="eyebrow" data-rv>
                Delivery model
              </p>
              <h2 className="fill">A mature process for calm, predictable delivery.</h2>
              <p data-rv>
                How we reduce risk before, during, and after the build. You approve the scope, then
                the design, then working software — never a surprise at the end.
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
            <div>
              {process.map((step, i) => (
                <div className="step" data-rv data-step style={delay(i * 60)} key={step.title}>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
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

      <ContactCta />
    </div>
  );
}
