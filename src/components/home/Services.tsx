"use client";

/**
 * The six services — a large-type accordion beside a sticky photo that
 * crossfades to match, v7 lines 805–877 and the script at ~1299.
 *
 * Slugs and order come from `src/data/services.ts`, so the homepage can't link
 * to a service page that doesn't exist or quietly reorder itself. Everything
 * else — display name, benefit copy, tags, photo, outcome card — is v7's,
 * mapped by slug below. The names differ from the data file on purpose: the
 * accordion wants "Custom Websites" and "Inventory & POS" at 42px, where the
 * service pages title themselves "Custom Website Development" and "Inventory
 * Management". A slug with no entry here falls back to its data-file title and
 * short description rather than vanishing, which is the failure you'd actually
 * notice if a seventh service ever lands.
 *
 * The data file's own marketing fields (`badge1: "+99.8%"`, "Top 1% Lighthouse",
 * and friends) are deliberately not read here. v7 dropped those claims, and
 * importing them back in through the data file would undo that by accident.
 */

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { services } from "@/data/services";
import { FillHeading, Reveal, usePrefersReducedMotion } from "./motion";

/** Hover only opens a panel above this width, as in the preview. */
const HOVER_MIN_WIDTH = 920;

interface ServiceCopy {
  /** Accordion name, shorter than the service page's own title. */
  name: string;
  image: string;
  alt: string;
  /** Mono pill over the photo. */
  caption: string;
  /** White card at the foot of the photo. */
  outcome: { title: string; body: string };
  /** Benefit paragraph: the lead sentence renders bold, the rest follows it. */
  lead: string;
  body: string;
  tags: string[];
  linkLabel: string;
}

const COPY: Record<string, ServiceCopy> = {
  "custom-websites": {
    name: "Custom Websites",
    image: "/home/svc-websites.jpg",
    alt: "A designer reviewing a business website on a large monitor and phone",
    caption: "Custom websites · Enquiry-first",
    outcome: {
      title: "Enquiries, not just visits",
      body: "Call, WhatsApp and quotation forms on every service page",
    },
    lead: "Built to make the phone ring.",
    body: "A fast, custom site with a page for every service you sell and every area you cover, so Google has something real to rank — and a quotation form or WhatsApp button within reach on every screen.",
    tags: ["Next.js", "Local SEO", "Blogs included", "WhatsApp enquiries"],
    linkLabel: "Explore custom websites",
  },
  "web-apps": {
    name: "Web Applications",
    image: "/home/svc-webapps.jpg",
    alt: "A team using a business dashboard on laptops",
    caption: "Web applications · Portals & dashboards",
    outcome: {
      title: "Your business, one login",
      body: "Dashboards, bookings and customer portals your team actually uses",
    },
    lead: "Your business, in one login.",
    body: "Customer portals, booking systems and dashboards that show owners what's happening right now — instead of waiting for someone to send a spreadsheet at night.",
    tags: ["Dashboards", "Customer portals", "Bookings", "Roles & permissions"],
    linkLabel: "Explore web applications",
  },
  wordpress: {
    name: "WordPress Websites",
    image: "/home/svc-wordpress.jpg",
    alt: "An editor publishing a blog article",
    caption: "WordPress · Yours to edit",
    outcome: {
      title: "Publish without a developer",
      body: "Prices, offers and blogs updated by you, in minutes",
    },
    lead: "Professional, and still yours to edit.",
    body: "Change a price, add a service or publish an offer yourself in minutes. We handle the design, speed, security, backups and the monthly blogs that keep search traffic growing.",
    tags: ["Easy editing", "WooCommerce", "Speed & security", "Monthly blogs"],
    linkLabel: "Explore WordPress",
  },
  "shopify-ecommerce": {
    name: "Shopify & E-commerce",
    image: "/home/svc-ecommerce.jpg",
    alt: "A premium online store packing an order",
    caption: "Shopify & e-commerce · Selling online",
    outcome: {
      title: "Orders while you sleep",
      body: "Cash on delivery, courier booking and a checkout buyers trust",
    },
    lead: "A store that finishes the sale.",
    body: "Product pages that answer the questions buyers actually ask, a checkout that doesn't lose people on phones, and the payment and delivery options your market expects — including cash on delivery.",
    tags: ["Shopify", "Cash on delivery", "Courier booking", "Product SEO"],
    linkLabel: "Explore e-commerce",
  },
  "custom-software": {
    name: "Custom Software",
    image: "/home/svc-software.jpg",
    alt: "An operations team reviewing workflow software on a large display",
    caption: "Custom software · Built around you",
    outcome: {
      title: "Software that fits the work",
      body: "Workflows, invoicing and reports shaped to your operation",
    },
    lead: "Software shaped around how you already work.",
    body: "Quotations, approvals, invoicing and customer follow-up stop depending on who remembers. The system does the repetitive part; your team does the part that needs judgement.",
    tags: ["Workflow automation", "Invoicing", "AI integrations", "Reports"],
    linkLabel: "Explore custom software",
  },
  inventory: {
    name: "Inventory & POS",
    image: "/home/svc-inventory.jpg",
    alt: "A worker scanning stock in a modern warehouse",
    caption: "Inventory & POS · Stock that agrees",
    outcome: {
      title: "Stock you can trust",
      body: "Barcode scanning and low-stock alerts across every branch",
    },
    lead: "Know what you have, without counting it.",
    body: "Barcode receiving, recipe-linked deductions, low-stock alerts and multi-branch stock that stays in sync with the till — the same engine that runs Dine3D.",
    tags: ["Barcode scanning", "Low-stock alerts", "Multi-branch", "Works offline"],
    linkLabel: "Explore inventory",
  },
};

interface Row {
  slug: string;
  href: string;
  copy: ServiceCopy;
}

const ROWS: Row[] = services.map((service) => ({
  slug: service.slug,
  href: `/services/${service.slug}`,
  copy: COPY[service.slug] ?? {
    name: service.title,
    image: "/home/svc-websites.jpg",
    alt: "",
    caption: service.title,
    outcome: { title: service.title, body: service.short },
    lead: service.short,
    body: service.description,
    tags: service.bullets,
    linkLabel: `Explore ${service.title.toLowerCase()}`,
  },
}));

export default function Services() {
  const [open, setOpen] = useState(0);
  // Photos other than the first aren't in the DOM until they're wanted. All six
  // scenes stack in the same sticky box, so `loading="lazy"` alone doesn't save
  // anything: once the section scrolls into view the browser considers every
  // stacked photo visible and fetches the lot (~650 KB) for one picture.
  const [wanted, setWanted] = useState<ReadonlySet<number>>(() => new Set([0]));
  const reduced = usePrefersReducedMotion();
  const listRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const show = useCallback((index: number) => {
    setOpen(index);
    setWanted((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
  }, []);

  // A crossfade into a photo that hasn't arrived yet shows the dark box, so
  // once the section is near, warm the rest during idle time. Skipped on
  // Save-Data and on phones, where the visual sits above the list and most
  // readers never open a second panel.
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (connection?.saveData || window.innerWidth <= HOVER_MIN_WIDTH) return;

    let idle = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const warm = () => setWanted(new Set(ROWS.map((_, i) => i)));
        idle =
          typeof window.requestIdleCallback === "function"
            ? window.requestIdleCallback(warm, { timeout: 2500 })
            : window.setTimeout(warm, 600);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(list);
    return () => {
      io.disconnect();
      if (idle) {
        if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
        window.clearTimeout(idle);
      }
    };
  }, []);

  // Arrow keys move between headers, per the accordion pattern. Tab still walks
  // through everything in order, so this is a shortcut rather than a trap.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = ROWS.length - 1;
    const target =
      event.key === "ArrowDown"
        ? Math.min(index + 1, last)
        : event.key === "ArrowUp"
          ? Math.max(index - 1, 0)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (target === null) return;
    event.preventDefault();
    buttonRefs.current[target]?.focus();
  };

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Reveal as="p" className="eyebrow">
              What we build
            </Reveal>
            <FillHeading text="Six services. One goal — more business, less manual work." />
          </div>
          <Reveal as="p">
            Hover or tap a service to see what it looks like in a real business — then read what it
            does for yours.
          </Reveal>
        </div>

        <div className="svc-grid">
          {/*
            Decorative as a whole: the caption and outcome card restate the open
            panel beside it, and six stacked scenes would otherwise be read out
            six times over. The photo's alt text still describes the picture for
            anyone who does reach it.
          */}
          <Reveal className="svc-visual" variant="scale" id="svcVisual">
            {ROWS.map((row, i) => (
              <div
                key={row.slug}
                className={i === open ? "svc-scene on" : "svc-scene"}
                aria-hidden={i === open ? undefined : true}
              >
                {wanted.has(i) ? (
                  <Image
                    className="ph"
                    src={row.copy.image}
                    alt={row.copy.alt}
                    fill
                    sizes="(max-width: 920px) calc(100vw - 40px), (max-width: 1180px) 42vw, 560px"
                    // The first scene is the one on screen when the section
                    // arrives; the preview marked it fetchpriority="high",
                    // which would put a below-the-fold photo in competition
                    // with the hero poster. Eager without priority is enough.
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                ) : null}
                <p className="cap">{row.copy.caption}</p>
                <div className="svc-outcome">
                  <span className="dot">
                    <Check size={19} strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  <div>
                    <b>{row.copy.outcome.title}</b>
                    <span>{row.copy.outcome.body}</span>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>

          <div className="svc-list" id="svcList" ref={listRef}>
            {ROWS.map((row, i) => {
              const isOpen = i === open;
              const panelId = `svc-panel-${row.slug}`;
              const buttonId = `svc-button-${row.slug}`;
              return (
                <div key={row.slug} className={isOpen ? "svc on" : "svc"}>
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className="svc-btn"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      ref={(el) => {
                        buttonRefs.current[i] = el;
                      }}
                      onClick={() => show(i)}
                      onMouseEnter={() => {
                        // Preview behaviour, plus a pointer check: a touch
                        // laptop wider than 920px fires mouseenter on tap, and
                        // opening on hover there fights the click.
                        if (
                          !reduced &&
                          window.innerWidth > HOVER_MIN_WIDTH &&
                          window.matchMedia("(hover: hover) and (pointer: fine)").matches
                        ) {
                          show(i);
                        }
                      }}
                      onFocus={() =>
                        setWanted((prev) => (prev.has(i) ? prev : new Set(prev).add(i)))
                      }
                      onKeyDown={(event) => onKeyDown(event, i)}
                    >
                      <span className="no">{String(i + 1).padStart(2, "0")}</span>
                      {/*
                        The thumbnail asks for the same `sizes` as the scene
                        beside it, so both resolve to one optimiser URL and
                        each photo downloads once instead of twice at two
                        widths. It's decorative (the name beside it says it),
                        hence the empty alt.
                      */}
                      <Image
                        className="thumb"
                        src={row.copy.image}
                        alt=""
                        width={156}
                        height={112}
                        sizes="(max-width: 920px) calc(100vw - 40px), (max-width: 1180px) 42vw, 560px"
                        loading="lazy"
                      />
                      <span className="nm">{row.copy.name}</span>
                      <span className="plus">
                        <Plus size={17} strokeWidth={2} aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  {/*
                    The panel stays in the DOM so its copy and service link are
                    in the HTML Google reads, closed or not. `inert` is what
                    keeps a collapsed panel's link out of the tab order and the
                    accessibility tree — height: 0 alone doesn't, and the
                    preview left five invisible links tabbable.
                  */}
                  <div
                    className="svc-body"
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen}
                  >
                    <div>
                      <div className="svc-inner">
                        <p>
                          <b>{row.copy.lead}</b> {row.copy.body}
                        </p>
                        <div className="svc-tags">
                          {row.copy.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <Link className="textlink" href={row.href}>
                          {row.copy.linkLabel}{" "}
                          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
