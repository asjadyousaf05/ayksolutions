"use client";

/**
 * Pricing page body, rethemed to the approved homepage look.
 *
 * The currency table, formatPrice, every package amount and feature list
 * below are the original data. Project packages are presented as
 * starting-from prices because the final scope can vary; standard monthly
 * care stays exact. The old mobile swipe slider is gone in favour of one
 * responsive grid — same cards at every width, no second copy of the markup
 * to drift out of step.
 */

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  Eye,
  FileCheck,
  FileText,
  Headphones,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Chip, MotionSection } from "@/components/home/motion-lower";

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

export type CurrencyCode = "USD" | "SAR" | "EUR" | "GBP";

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rate: number;
}

export const currencies: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", label: "$ USD", symbol: "$", rate: 1 },
  SAR: { code: "SAR", label: "﷼ SAR", symbol: "SAR ", rate: 3.75 },
  EUR: { code: "EUR", label: "€ EUR", symbol: "€", rate: 0.92 },
  GBP: { code: "GBP", label: "£ GBP", symbol: "£", rate: 0.79 },
};

export function formatPrice(usdPrice: number, currencyCode: CurrencyCode): string {
  const curr = currencies[currencyCode];
  if (currencyCode === "USD") return `${curr.symbol}${usdPrice}`;
  if (currencyCode === "SAR") {
    const raw = usdPrice * curr.rate;
    const rounded = Math.round(raw / 10) * 10 - 1;
    return `${curr.symbol}${rounded > 0 ? rounded : Math.round(raw)}`;
  }
  if (currencyCode === "EUR") {
    const raw = usdPrice * curr.rate;
    const rounded = Math.round(raw / 5) * 5 - 1;
    return `${curr.symbol}${rounded > 0 ? rounded : Math.round(raw)}`;
  }
  if (currencyCode === "GBP") {
    const raw = usdPrice * curr.rate;
    const rounded = Math.round(raw / 5) * 5 - 1;
    return `${curr.symbol}${rounded > 0 ? rounded : Math.round(raw)}`;
  }
  return `${curr.symbol}${Math.round(usdPrice * curr.rate)}`;
}

interface PricingPlan {
  id: string;
  title: string;
  subtitle: string;
  priceUSD: number;
  popular?: boolean;
  features: string[];
  buttonText: string;
  footerText: string;
  trustTag?: string;
}

const mainPlans: PricingPlan[] = [
  {
    id: "starter",
    title: "Starter Website",
    subtitle:
      "For individuals, startups and small businesses that need a professional online presence.",
    priceUSD: 199,
    features: [
      "Up to 5 professional pages",
      "Responsive mobile design",
      "Contact and enquiry forms",
      "WhatsApp integration",
      "Social media links",
      "Basic on-page SEO",
      "Google Maps integration",
      "Basic performance optimization",
      "Domain and hosting connection",
      "14 days post-launch support",
    ],
    buttonText: "Start Your Website",
    footerText: "Best for portfolios, local businesses and service providers.",
  },
  {
    id: "business",
    title: "Business Growth",
    subtitle:
      "For growing businesses that need a stronger website, better lead generation and custom functionality.",
    priceUSD: 399,
    popular: true,
    trustTag: "Most selected by growing businesses",
    features: [
      "Up to 10 custom pages",
      "Premium responsive design",
      "Lead-generation landing sections",
      "Advanced contact and enquiry forms",
      "WhatsApp and email integrations",
      "Blog or content management",
      "Basic analytics setup",
      "SEO-ready page structure",
      "Speed and performance optimization",
      "Custom animations and interactions",
      "30 days post-launch support",
      "Two revision rounds",
    ],
    buttonText: "Grow Your Business",
    footerText: "Best for agencies, schools, clinics, restaurants and professional companies.",
  },
  {
    id: "ecommerce",
    title: "Ecommerce Store",
    subtitle:
      "For brands that want to sell products through a modern and professional online store.",
    priceUSD: 499,
    features: [
      "Shopify or custom ecommerce setup",
      "Professional homepage design",
      "Product and collection structure",
      "Mobile shopping optimization",
      "Product-page design",
      "Cart and checkout improvements",
      "Shipping and policy-page setup",
      "Payment or COD configuration",
      "WhatsApp order support",
      "Basic ecommerce SEO",
      "Analytics integration",
      "30 days post-launch support",
    ],
    buttonText: "Launch Your Store",
    footerText: "Best for ecommerce brands, Instagram sellers and product-based businesses.",
  },
  {
    id: "ai-automation",
    title: "AI Lead Automation",
    subtitle:
      "For businesses that want to automate enquiries, customer questions and lead collection.",
    priceUSD: 299,
    features: [
      "Website AI assistant",
      "Business FAQ setup",
      "Lead information collection",
      "Human handoff workflow",
      "Email or Google Sheets integration",
      "Appointment or callback requests",
      "Custom business knowledge setup",
      "Basic conversation analytics",
      "One automation workflow",
      "30 days technical support",
    ],
    buttonText: "Automate Your Leads",
    footerText: "Best for businesses receiving repeated customer enquiries.",
  },
];

const carePlans = [
  {
    title: "Website Care",
    priceUSD: 39,
    features: [
      "Regular backups",
      "Security checks",
      "Minor content changes",
      "Form testing",
      "Performance monitoring",
      "Technical support",
    ],
  },
  {
    title: "Ecommerce Care",
    priceUSD: 79,
    features: [
      "Product updates",
      "Banner and collection changes",
      "Store maintenance",
      "Discount setup",
      "Technical support",
      "Basic SEO improvements",
    ],
  },
];

const trustStripItems = [
  {
    icon: FileText,
    title: "Clear Project Scope",
    body: "Everything included in your package is documented before development starts.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment Milestones",
    body: "Payments are divided into clear stages, so you always know what you are paying for.",
  },
  {
    icon: Clock,
    title: "Regular Progress Updates",
    body: "You receive updates throughout the project instead of waiting until the final delivery.",
  },
  {
    icon: Eye,
    title: "Review Before Final Payment",
    body: "You can review the agreed work before completing the remaining project payment.",
  },
  {
    icon: Headphones,
    title: "Post-Launch Support",
    body: "Every package includes support after launch to help ensure a smooth transition.",
  },
];

const promiseSteps = [
  {
    num: "01",
    title: "Step 1 — Define",
    body: "We discuss your business goals, requirements, timeline and expected results.",
  },
  {
    num: "02",
    title: "Step 2 — Confirm",
    body: "You receive a clear proposal covering the scope, price, deliverables and payment milestones.",
  },
  {
    num: "03",
    title: "Step 3 — Build",
    body: "We develop your solution while sharing progress updates and review links.",
  },
  {
    num: "04",
    title: "Step 4 — Launch",
    body: "After approval, we launch the project and provide the included support period.",
  },
];

const trustBadges = [
  "Transparent Pricing",
  "Milestone-Based Payments",
  "Responsive Communication",
  "Mobile-First Development",
  "Post-Launch Assistance",
];

const guaranteeCards = [
  {
    icon: FileCheck,
    title: "Scope Clarity",
    body: "You approve the project requirements before development begins.",
  },
  {
    icon: Smartphone,
    title: "Quality Review",
    body: "The project is checked across common screen sizes and key user journeys before launch.",
  },
  {
    icon: Rocket,
    title: "Launch Assistance",
    body: "We help connect the website, domain, hosting and required business integrations.",
  },
];

const faqs = [
  {
    q: "Can I request custom features?",
    a: "Yes. The starting-from price covers the scope listed in each package. If you need extra pages, features or languages, we include them in your written quote before work starts, so there are no surprises later.",
  },
  {
    q: "Are domain and hosting charges included?",
    a: "Domain, hosting and paid third-party tools are quoted separately when required.",
  },
  {
    q: "How long does a website take?",
    a: "A standard business website usually takes 7–14 working days, depending on content, revisions and functionality.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Each package includes a support period, and monthly maintenance plans are also available.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can improve its design, mobile responsiveness, performance, structure and conversion flow.",
  },
  {
    q: "Can you build a custom platform, POS or SaaS product?",
    a: "Yes. Custom software, POS and inventory systems, dashboards, marketplaces and AI products do not carry a package price because the scope varies too much. We quote them after a free scoping call, in writing, before any work starts.",
  },
];

export function PricingSection() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <>
      <header className="in-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span>Pricing</span>
          </nav>
          <p className="eyebrow">Simple &amp; transparent pricing</p>
          <h1>
            Choose the right plan <span className="dim">for your business.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              Honest starting-from packages for clearly listed scopes.{" "}
              <b>Choose your currency below</b> — the deliverables and payment milestones stay
              exactly the same.
            </p>
            <div className="pr-currency">
              <div className="pr-pills" role="group" aria-label="Currency">
                {(Object.keys(currencies) as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                  >
                    {currencies[code].label}
                  </button>
                ))}
              </div>
              <small>
                Currency values are estimates. Final quotations are confirmed before the project
                begins.
              </small>
            </div>
          </div>
        </div>
      </header>

      <MotionSection id="pricing">
        <div className="wrap">
          <div className="pr-grid">
            {mainPlans.map((plan, idx) => (
              <article
                className={plan.popular ? "pr-card hot" : "pr-card"}
                key={plan.id}
                data-rv
                style={delay(idx * 70)}
              >
                {plan.popular && <span className="tag">Most popular</span>}
                <h3>{plan.title}</h3>
                <p className="sub">{plan.subtitle}</p>
                <p className="from">Starting from</p>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currency}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="price"
                  >
                    {formatPrice(plan.priceUSD, currency)}
                  </motion.span>
                </AnimatePresence>
                <ul className="in-checks">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="foot">
                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.title)}`}
                    className={plan.popular ? "btn btn-red" : "btn btn-dark"}
                  >
                    <span>{plan.buttonText}</span> <Chip />
                  </Link>
                  <p className="best">{plan.footerText}</p>
                  <p className="assure">
                    <span>
                      <b>✓ Clear deliverables</b>
                    </span>
                    <span>✓ No hidden development charges</span>
                    {plan.trustTag && <span className="trust">⭐ {plan.trustTag}</span>}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="pr-quote-note" data-rv>
            <b>How the final quote works:</b> each project price starts from the amount shown and
            depends on the pages, features and languages you actually need. We confirm the exact
            total in writing before work starts. Custom software and POS systems carry no package
            price — we quote those after a free scoping call.
          </p>

          <div className="pr-badges" data-rv>
            {trustBadges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="pr-split-cards">
            <div className="pr-panel dark" data-rv>
              <p className="eyebrow">Start with confidence</p>
              <h3>Pay as work progresses — not all upfront</h3>
              <p>
                You do not need to pay the complete project price before work begins. Most projects
                start with a 50% upfront payment, followed by the remaining payment after the agreed
                work has been completed and reviewed.
              </p>
              <ul className="in-checks">
                <li>Clear scope before payment</li>
                <li>Progress visibility during development</li>
                <li>Final review before project completion</li>
              </ul>
              <p className="note">
                Payment terms may vary for larger, longer or custom projects and will always be
                confirmed in the project proposal.
              </p>
            </div>

            <div className="pr-panel" data-rv style={delay(80)}>
              <p className="eyebrow">Enterprise &amp; custom</p>
              <h3>Need something more advanced?</h3>
              <p>
                Planning a SaaS platform, marketplace, POS or inventory system, custom dashboard,
                mobile application or AI-powered business product? We do not put a package price on
                work like this, because the scope decides the number.
              </p>
              <p className="note">
                ✓ Free scoping call first, then a detailed written quotation before development
              </p>
              <div className="actions">
                <Link href="/contact?plan=Custom%20Solution" className="btn btn-red">
                  Request a custom quote <Chip />
                </Link>
                <Link href="/contact" className="plain">
                  Book a free consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Why the quoted price holds
              </p>
              <h2 className="fill">No confusing process. No unexpected charges.</h2>
            </div>
            <p data-rv>
              From the first discussion to the final launch, every stage is handled with clear
              communication, defined deliverables and visible progress.
            </p>
          </div>
          <div className="in-rows">
            {trustStripItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div className="r" key={item.title} data-rv>
                  <span className="no">0{idx + 1}</span>
                  <h3>
                    <span className="pr-icon" style={{ marginBottom: 16 }}>
                      <Icon size={20} />
                    </span>
                    {item.title}
                  </h3>
                  <p>{item.body}</p>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 96 }}>
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  Transparent process
                </p>
                <h2 className="fill">Our transparent project promise</h2>
              </div>
              <p data-rv>No disappearing after payment. Four stages, each one approved by you.</p>
            </div>
            <div className="in-grid c4">
              {promiseSteps.map((step, idx) => (
                <div className="in-card" key={step.num} data-rv style={delay(idx * 70)}>
                  <span className="no">/ {step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Ongoing maintenance &amp; care
              </p>
              <h2 className="fill">Keep your website secure, updated and performing</h2>
            </div>
            <p data-rv>Maintenance plans can be added after the website is launched.</p>
          </div>
          <div className="pr-care">
            {carePlans.map((care, idx) => (
              <div className="in-card" key={care.title} data-rv style={delay(idx * 80)}>
                <div className="head">
                  <h3>{care.title}</h3>
                  <span className="amount">
                    {formatPrice(care.priceUSD, currency)}
                    <small>/mo</small>
                  </span>
                </div>
                <ul className="in-checks">
                  {care.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 96 }}>
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  Our commitment
                </p>
                <h2 className="fill">Built around clarity, quality and accountability</h2>
              </div>
              <p data-rv>
                Our responsibility does not end when the design looks good. We focus on responsive
                performance, reliable functionality, clear communication and a smooth launch
                experience.
              </p>
            </div>
            <div className="in-grid c3">
              {guaranteeCards.map((g, idx) => {
                const Icon = g.icon;
                return (
                  <div className="in-card" key={g.title} data-rv style={delay(idx * 70)}>
                    <span className="pr-icon">
                      <Icon size={20} />
                    </span>
                    <h3>{g.title}</h3>
                    <p>{g.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow" data-rv>
                Frequently asked questions
              </p>
              <h2 className="fill">Pricing &amp; project enquiries</h2>
              <p data-rv>
                The questions people ask before they commit. If yours isn&apos;t here, ask it
                directly — you&apos;ll get a straight answer, not a sales script.
              </p>
            </div>
            <div className="faq">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className={isOpen ? "q on" : "q"} key={faq.q}>
                    <button type="button" aria-expanded={isOpen} onClick={() => toggleFaq(idx)}>
                      <span>{faq.q}</span>
                      <span className="plus" aria-hidden="true">
                        +
                      </span>
                    </button>
                    <div className="a">
                      <div>
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </MotionSection>

      {/* The page's own closing offer, kept as it was: a free consultation or
          a custom quote. The homepage's free-concept block isn't swapped in
          here, because that would change what this page promises. */}
      <MotionSection className="cta-sec">
        <div className="wrap">
          <div className="cta" data-rv="scale">
            <div className="glow" aria-hidden="true" />
            <div className="cta-in">
              <div>
                <p className="eyebrow">Free project consultation</p>
                <h2>
                  Not sure which package fits <span className="dim">your business?</span>
                </h2>
                <p>
                  Tell us what you are planning, and we will recommend the most suitable approach
                  without pushing unnecessary features.
                </p>
              </div>
              <div className="cta-actions">
                <Link href="/contact" className="btn btn-red">
                  Get a free project consultation <Chip />
                </Link>
                <Link href="/contact?plan=Custom%20Quote" className="btn btn-ghost">
                  Request a custom quote <Chip />
                </Link>
                <small>
                  No obligation. No hidden consultation fee. Just a clear discussion about your
                  project.
                </small>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </>
  );
}
