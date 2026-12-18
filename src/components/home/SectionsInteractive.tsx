"use client";

/**
 * The two lower-homepage sections that genuinely need state: the technology
 * tabs and the FAQ accordion. They live apart from Sections.tsx so that file
 * can stay on the server — Insights reads src/data/posts.ts, and dragging
 * every blog body into the client bundle for the sake of an accordion would
 * be a poor trade. Sections.tsx re-exports both, so callers still import
 * from one place.
 *
 * Copy is the approved preview's (novalix-software-house-v7.html ~1082-1192).
 * Every panel and every answer is in the DOM from the first render; the CSS
 * decides what's open, which keeps the text readable to search engines.
 */

import { useRef, useState, type KeyboardEvent } from "react";
import { MotionSection } from "./motion-lower";

/* ------------------------------------------------------------------ */
/* Technologies                                                        */
/* ------------------------------------------------------------------ */

interface TechCell {
  name: string;
  mono?: boolean;
  text: string;
}

const TECH_TABS: Array<{ label: string; cells: TechCell[] }> = [
  {
    label: "Web & stores",
    cells: [
      {
        name: "Next.js",
        text: "Custom websites and web apps that load instantly and give Google clean, readable pages.",
      },
      {
        name: "React",
        text: "Dashboards, portals and POS screens that stay responsive while your team works.",
      },
      {
        name: "WordPress",
        text: "When you want to edit prices, services and offers yourself without calling a developer.",
      },
      {
        name: "Shopify",
        text: "Stores with a checkout buyers already trust, plus cash on delivery where your market expects it.",
      },
      {
        name: "TypeScript",
        mono: true,
        text: "Fewer bugs reaching your customers, because whole classes of mistakes get caught while we write.",
      },
      {
        name: "Node.js",
        text: "The APIs behind bookings, inventory sync, invoicing and third-party integrations.",
      },
      {
        name: "PostgreSQL",
        text: "Orders, stock and customer records in a database that stays correct as you grow.",
      },
      {
        name: "WooCommerce",
        text: "WordPress stores when you need full control over products, pricing and checkout rules.",
      },
    ],
  },
  {
    label: "Cloud & hosting",
    cells: [
      {
        name: "aws",
        mono: true,
        text: "Servers, storage and databases for software that has to stay up during your busiest hours.",
      },
      {
        name: "Cloudflare",
        text: "Global caching, DNS and protection, so a customer in Sydney loads your site as fast as one in Riyadh.",
      },
      {
        name: "Vercel",
        text: "Preview links for every change, which means you approve work before it ever reaches your customers.",
      },
      {
        name: "Google Cloud",
        text: "Maps, location data and cloud services when your business depends on where customers are.",
      },
      {
        name: "Docker",
        mono: true,
        text: "The same environment in testing and production, so launches stop being an adventure.",
      },
      {
        name: "GitHub",
        text: "Every change reviewed and reversible. Your code stays yours, with a full history.",
      },
      {
        name: "Backups",
        text: "Scheduled backups and tested restores, because a backup nobody has restored is a hope.",
      },
      {
        name: "Monitoring",
        text: "Uptime and error alerts that reach us before your customers notice anything.",
      },
    ],
  },
  {
    label: "Growth & AI",
    cells: [
      {
        name: "Google",
        text: "Analytics, Search Console and Business Profile set up properly, so you can see which pages earn enquiries.",
      },
      {
        name: "Claude",
        text: "AI features inside your software — drafting replies, summarising enquiries, answering common questions from your own content.",
      },
      {
        name: "WhatsApp",
        text: "Enquiry buttons and quotation routing for markets where business happens in chat, not email.",
      },
      {
        name: "Stripe",
        text: "Card payments, deposits and subscriptions with receipts and refunds handled cleanly.",
      },
      {
        name: "Local SEO",
        text: "Service and suburb pages, structured data and reviews — the work that brings free enquiries.",
      },
      {
        name: "Blogs",
        text: "Regular articles answering what your customers actually search for, published on schedule.",
      },
      {
        name: "Email",
        text: "Quotation follow-ups and order updates that send themselves, in your voice.",
      },
      {
        name: "Analytics",
        text: "A monthly read on what's working, in plain language rather than a dashboard dump.",
      },
    ],
  },
];

export function Technologies() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = TECH_TABS.length - 1;
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") nextIndex = index === 0 ? last : index - 1;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = last;
    if (nextIndex === null) return;
    event.preventDefault();
    setActive(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <MotionSection className="tech" id="tech">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-rv>
              Our stack
            </p>
            {/* "Technologies we build with" is the honest framing throughout:
                Claude, Google and AWS are tools in the stack, never partners. */}
            <h2 className="fill">Technologies we build with, chosen for the job.</h2>
          </div>
          <p data-rv>
            We don&apos;t sell you a framework. A clinic website, a perfume store and a restaurant
            POS need different tools, so we pick per project and explain why.
          </p>
        </div>

        <div className="tech-tabs" data-rv role="tablist" aria-label="Technologies we build with">
          {TECH_TABS.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              role="tab"
              id={`tech-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`tech-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              className={active === i ? "tech-tab on" : "tech-tab"}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {TECH_TABS.map((tab, i) => (
          <div
            key={tab.label}
            className={active === i ? "tech-panel on" : "tech-panel"}
            role="tabpanel"
            id={`tech-panel-${i}`}
            aria-labelledby={`tech-tab-${i}`}
            hidden={active !== i}
          >
            <div className="tech-grid">
              {tab.cells.map((cell) => (
                <div className="tech-cell" key={cell.name}>
                  <p className={cell.mono ? "wm mono" : "wm"}>{cell.name}</p>
                  <p>{cell.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <p className="tech-note" data-rv>
          These are the platforms and tools we build and integrate with. We name them because
          you&apos;ll own the accounts — your hosting, your analytics, your store — not because a
          logo wall looks impressive.
        </p>
      </div>
    </MotionSection>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

const QUESTIONS = [
  {
    question: "Can you guarantee we'll rank first on Google?",
    answer:
      "No — and you should be careful with anyone who says they can, because Google doesn't sell that spot. What we can do is the work that reliably earns it over time: a page for every service and area, fast loading, structured data, reviews, and regular blogs answering what your customers search for. You'll see the progress in Search Console rather than taking our word for it.",
  },
  {
    question: "We already have a website. Do we need a new one?",
    answer:
      "Not always. If the structure is sound, speed fixes, proper service pages and blogs may be enough, and we'll tell you that. A rebuild makes sense when the site is slow on phones, impossible to update, or built so Google can't read what you offer. The free concept shows you the difference before you decide.",
  },
  {
    question: "Who writes the pages and the blogs?",
    answer:
      "We do. You give us the facts about your services, areas and prices you're comfortable sharing; we turn them into pages customers understand and Google can rank. Nothing gets published with invented numbers or claims you haven't approved.",
  },
  {
    question: "Do you work with Arabic and right-to-left layouts?",
    answer:
      "Yes. Tamkeen Zone and EBN AL ARAB are both Saudi businesses, and we build layouts that are ready for Arabic navigation and RTL reading rather than bolting translation on at the end. WhatsApp-first enquiries are standard, because that's how your customers actually contact you.",
  },
  {
    question: "What happens after the site goes live?",
    answer:
      "We verify every page on the live site, connect Analytics and Search Console, and submit the sitemap. Then the monthly work begins: blogs, updates, backups and small improvements based on what visitors actually do. You own the domain, content, code and accounts throughout.",
  },
  {
    question: "Can you connect the website to our POS or inventory?",
    answer:
      "That's the work we enjoy most. Because we run Dine3D ourselves, connecting online orders, stock levels, invoicing and reports is familiar ground — including keeping the till working when the internet drops, then syncing everything when it returns.",
  },
];

export function Faq() {
  // One open at a time, the first one to begin with, as the preview has it.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <MotionSection id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="faq-grid">
          <div className="faq-left">
            <p className="eyebrow" data-rv>
              Questions
            </p>
            <h2 className="fill">Asked on almost every first call.</h2>
            <p data-rv>
              Something else on your mind? Send it over WhatsApp and you&apos;ll get a straight
              answer, not a sales script.
            </p>
          </div>
          <div className="faq">
            {QUESTIONS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div className={isOpen ? "q on" : "q"} key={item.question}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      {item.question}
                      <span className="plus" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M8 2v12M2 8h12"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  {/* Always rendered — the grid-rows transition in the CSS is
                      what opens and closes it, so the answer stays in the DOM
                      for search engines either way. */}
                  <div
                    className="a"
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                  >
                    <div>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
