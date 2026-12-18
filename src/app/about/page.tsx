import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactCta, Process } from "@/components/home/Sections";
import { ArrowUpRightIcon, Chip, MotionSection } from "@/components/home/motion-lower";
import "../inner.css";
import "./about.css";

export const metadata: Metadata = {
  title: "About Novalix",
  description: "Novalix builds POS systems, cloud inventory and custom web systems.",
  alternates: {
    canonical: "https://www.novalix.tech/about/",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "About Novalix",
    description: "Practical POS, inventory and web systems for growing businesses.",
    url: "https://www.novalix.tech/about/",
  },
};

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

/* The six real service pages, described by what the client gets rather than
   by the stack behind it. Slugs must stay in step with src/data/services.ts. */
const builds = [
  {
    title: "Custom websites",
    href: "/services/custom-websites/",
    image: "/home/svc-websites.jpg",
    body: "Fast, custom-designed sites with a page for every service, so Google can read what you offer and customers can act on it.",
  },
  {
    title: "Web applications",
    href: "/services/web-apps/",
    image: "/home/svc-webapps.jpg",
    body: "Dashboards, portals and internal tools that replace spreadsheets and manual follow-up with one place your team trusts.",
  },
  {
    title: "WordPress websites",
    href: "/services/wordpress/",
    image: "/home/svc-wordpress.jpg",
    body: "WordPress when it's genuinely the right tool — set up properly, kept fast, and easy for your team to update without us.",
  },
  {
    title: "Shopify & e-commerce",
    href: "/services/shopify-ecommerce/",
    image: "/home/svc-ecommerce.jpg",
    body: "Stores built around the buying decision: clear products, honest delivery information and a checkout that doesn't lose people.",
  },
  {
    title: "Custom software",
    href: "/services/custom-software/",
    image: "/home/svc-software.jpg",
    body: "POS and business systems shaped around how your operation actually runs, not around what an off-the-shelf product allows.",
  },
  {
    title: "Inventory management",
    href: "/services/inventory/",
    image: "/home/svc-inventory.jpg",
    body: "Cloud inventory that keeps stock, orders and locations in sync, so the number on screen matches the shelf.",
  },
];

const principles = [
  {
    title: "Outcome-led",
    body: "Design and engineering tied to your business goals and measurable results. If a feature won't bring enquiries or save hours, we'll say so before you pay for it.",
  },
  {
    title: "Senior ownership",
    body: "Direct access to the people making product and delivery decisions. You won't explain your business to an account manager and hope the message survives.",
  },
  {
    title: "High craft",
    body: "Refined, fast, accessible interfaces your team can maintain. Speed is tested on real pages, not promised in a proposal.",
  },
  {
    title: "Built responsibly",
    body: "Documentation, security, analytics and handover — not just launch day. Your domain, content, code and data stay yours.",
  },
  {
    title: "Honest numbers only",
    body: "No invented client counts and no guaranteed first place on Google. We'd rather lose a sale than sell a result nobody can promise.",
  },
  {
    title: "We stay after launch",
    body: "Blogs, updates, backups and small improvements every month — the part most agencies skip, and the part that actually compounds.",
  },
];

const standards = [
  "Clear weekly demos and progress notes",
  "Responsive UI across desktop, tablet, and mobile",
  "SEO, analytics, accessibility, and performance checks",
  "Maintainable code with practical handover documentation",
];

const markets = [
  {
    code: "BE",
    name: "Belgium",
    body: "Multilingual structure from the start, so French, Dutch and English customers each land on a page that reads like it was written for them.",
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    body: "Arabic-ready layouts and WhatsApp-first enquiries, because that's how customers there actually start a conversation.",
  },
  {
    code: "AU",
    name: "Australia",
    body: "Service and suburb pages for trades and local businesses that live or die by being found in their own area.",
  },
  {
    code: "EU",
    name: "Europe, remotely",
    body: "Remote collaboration with clear weekly demos, so distance never becomes a reason you don't know where your project stands.",
  },
];

export default function AboutPage() {
  return (
    <div className="nvx inner">
      <header className="in-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span>About</span>
          </nav>
          <p className="eyebrow">About Novalix</p>
          <h1>
            Practical software <span className="dim">for growing businesses.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              We build POS systems, cloud inventory and websites that make daily work simpler —{" "}
              <b>serving small businesses in Belgium, Saudi Arabia, Europe and Australia</b>{" "}
              remotely, with the people who build your project on the call.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact/">
                Get a free consultation <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/services/">
                What we build <Chip />
              </Link>
            </div>
          </div>
          <div className="in-hero-media tall">
            <Image
              src="/home/hero-screens.jpg"
              alt="Website and software designs on screens"
              width={2048}
              height={1152}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
          </div>
        </div>
      </header>

      <MotionSection>
        <div className="wrap">
          <div className="in-split">
            <div className="ph" data-rv="scale">
              <Image
                src="/home/office-interior.jpg"
                alt="A modern software office"
                width={2048}
                height={1152}
                sizes="(max-width: 860px) 100vw, 640px"
                loading="lazy"
              />
            </div>
            <div>
              <p className="eyebrow" data-rv>
                How we think
              </p>
              <h2 className="fill">
                Professional software work should feel clear from the first call.
              </h2>
              <p className="lede" data-rv>
                We explain tradeoffs, show progress early, and leave you with a system your team can
                own.
              </p>
              <div className="prose" data-rv>
                <p>
                  Novalix exists because small businesses kept getting one of two bad options: an
                  expensive agency that disappears after launch, or a cheap template that Google
                  can&apos;t read and customers don&apos;t trust. We do the unglamorous middle
                  properly — a page for every service, forms that land where you&apos;ll see them,
                  and blogs that keep new customers arriving after the launch post is forgotten.
                </p>
                <p>
                  We also run our own software. Dine3D serves real restaurants, so uptime, offline
                  sync and support aren&apos;t theory for us. That discipline — checking the live
                  site page by page, documenting the handover, answering after launch — goes into
                  every client build.
                </p>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                What we build
              </p>
              <h2 className="fill">Websites that bring work in. Systems that run it.</h2>
            </div>
            <p data-rv>
              Most clients start with the website, because that&apos;s where customers arrive. The
              systems come when growth makes spreadsheets painful.
            </p>
          </div>
          <div className="in-grid c3">
            {builds.map((item, i) => (
              <Link
                className="in-card"
                href={item.href}
                key={item.title}
                data-rv
                style={delay((i % 3) * 70)}
              >
                <div className="ph">
                  <Image
                    src={item.image}
                    alt=""
                    width={1100}
                    height={733}
                    sizes="(max-width: 620px) 100vw, (max-width: 1080px) 50vw, 420px"
                    loading="lazy"
                  />
                </div>
                <span className="no">/ {`0${i + 1}`.slice(-2)}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="more">
                  See the service <ArrowUpRightIcon />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* The homepage process, reused rather than rewritten: one description
          of how projects run, so the two pages can't drift apart. */}
      <Process />

      <MotionSection className="in-dark on-dark">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Our principles
              </p>
              <h2 className="fill">Small enough to care. Experienced enough to ship.</h2>
            </div>
            <p data-rv>
              These aren&apos;t wall posters. They&apos;re the decisions we make when a shortcut
              would be easier and you&apos;d never know.
            </p>
          </div>
          <div className="why-grid">
            {principles.map((item, i) => (
              <div className="why-cell" data-rv style={delay((i % 3) * 70)} key={item.title}>
                <span className="no">/ {`0${i + 1}`.slice(-2)}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Where we work
              </p>
              <h2 className="fill">Built for your market, not translated into it.</h2>
            </div>
            <p data-rv>
              A plumber in Melbourne, a clinic in Riyadh and a studio in Brussels don&apos;t win
              customers the same way. The site structure shouldn&apos;t pretend they do.
            </p>
          </div>
          <div className="ab-markets">
            {markets.map((market, i) => (
              <div className="ab-market" data-rv style={delay(i * 70)} key={market.name}>
                <span className="code">{market.code}</span>
                <h3>{market.name}</h3>
                <p>{market.body}</p>
              </div>
            ))}
          </div>

          <div className="ab-standards">
            <div data-rv>
              <p className="eyebrow" style={{ marginBottom: 22 }}>
                Quality standards
              </p>
              <h3>We design the full operating experience, not just the visible pages.</h3>
              <p className="lede">
                Software also needs to be fast, reliable, secure, and understandable to the people
                who run it.
              </p>
            </div>
            <ul className="in-checks" data-rv>
              {standards.map((standard) => (
                <li key={standard}>{standard}</li>
              ))}
            </ul>
          </div>
        </div>
      </MotionSection>

      <ContactCta />
    </div>
  );
}
