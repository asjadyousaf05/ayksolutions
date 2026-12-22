import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/au/en/small-business-web-design/`;

export const metadata: Metadata = {
  title: "Small Business Web Design Australia | Novalix",
  description:
    "Mobile-first websites for Australian small businesses, consultants and service providers. Clear scope, fast delivery and ongoing website support. Serving Australian businesses remotely.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Small Business Web Design Australia | Novalix",
    description:
      "Mobile-first websites for Australian small businesses, consultants and service providers.",
    url: canonicalUrl,
    locale: "en_AU",
  },
};

const included = [
  "Custom mobile-first responsive design",
  "Clear service and product presentation",
  "Enquiry and contact forms",
  "Google Maps and Google Business integration",
  "WhatsApp and email integration",
  "SEO-ready site structure",
  "Google Analytics setup",
  "Performance and security optimisation",
  "Transparent pricing — no hidden costs",
  "Ongoing support after launch",
];

const australianIndustries = [
  {
    name: "Tradies & Construction",
    desc: "Websites for builders, plumbers, electricians, landscapers and tradespeople with quote forms and service area coverage.",
  },
  {
    name: "Local Service Businesses",
    desc: "Professional websites for cleaning, pest control, removals, beauty services and other local service providers.",
  },
  {
    name: "Consultants & Professionals",
    desc: "Clean, credible websites for accountants, lawyers, coaches, financial advisers and business consultants.",
  },
  {
    name: "Health & Wellness",
    desc: "Booking-ready websites for physiotherapists, personal trainers, nutritionists and wellness practitioners.",
  },
  {
    name: "Retail & E-commerce",
    desc: "Online stores for Australian product-based businesses with Shopify or custom ecommerce solutions.",
  },
  {
    name: "Restaurants & Hospitality",
    desc: "Menu showcases, online reservations and Google Maps integration for cafes, restaurants and catering businesses.",
  },
];

const faqs = [
  {
    q: "How much does a small business website cost in Australia?",
    a: "Our website packages start from the prices listed on our pricing page. The final total depends on the pages, features, languages and integrations you need, and we confirm it in a clear written proposal before work starts.",
  },
  {
    q: "Do you work with Australian businesses remotely?",
    a: "Yes. We serve Australian small businesses entirely remotely. All collaboration, reviews and approvals happen online. We communicate clearly across time zones and respond quickly to messages.",
  },
  {
    q: "How quickly can my Australian business website go live?",
    a: "Eligible standard business websites can launch in as little as seven days after content, scope and assets are confirmed. Larger projects typically take three to six weeks.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We frequently redesign outdated websites for Australian businesses — improving mobile usability, page speed, service clarity and overall professional presentation.",
  },
  {
    q: "Do you build Shopify stores for Australian businesses?",
    a: "Yes. We build and customise Shopify stores configured for Australian businesses, including local payment gateways and Australian shipping integration.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Small Business Web Design Australia | Novalix",
      inLanguage: "en-AU",
      isPartOf: { "@id": `${domain}/#website` },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: domain },
        { "@type": "ListItem", position: 2, name: "Small Business Web Design", item: canonicalUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "Service",
      name: "Small Business Web Design Australia",
      provider: { "@id": `${domain}/#organization` },
      areaServed: { "@type": "Country", name: "Australia" },
      description:
        "Professional website design for Australian small businesses. Mobile-first, conversion-focused and delivered remotely with ongoing support.",
      url: canonicalUrl,
    },
  ],
};

export default function AustraliaWebDesignPage() {
  return (
    <div className="nvx inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="in-hero mkt-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Australia</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Small Business Web Design</span>
          </nav>

          <p className="eyebrow">Serving Australian businesses remotely</p>
          <h1 id="au-h1">
            Professional websites for Australian <span className="dim">small businesses.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              We design mobile-first, conversion-focused websites for Australian small businesses,
              tradies, consultants and service providers. Clear scope, transparent pricing and
              genuine support after launch — delivered remotely to businesses across Australia.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact?market=australia">
                Get Your Free Consultation <Chip />
              </Link>
              <a
                className="btn btn-ghost"
                href="https://wa.me/923275110501?text=Hi%20Novalix%2C%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20Australian%20business."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <Chip />
              </a>
              <Link className="btn btn-ghost" href="/projects">
                View Our Work <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-australia.jpg"
              alt="Local shops and a cafe on a Melbourne high street at dusk"
              width={1600}
              height={686}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>Melbourne</b> · Businesses across Australia, served remotely
            </figcaption>
          </figure>
        </div>
      </header>
      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">What's included</p>
              <h2 id="au-included-heading" className="fill">
                What is included in every Australian business website
              </h2>
            </div>
          </div>
          <ul className="in-checks mkt-included" data-rv>
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </MotionSection>
      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Industries</p>
              <h2 id="au-industries-heading" className="fill">
                Websites for Australian business types
              </h2>
            </div>
            <p>
              We design websites that match the specific needs and customer expectations of your
              industry.
            </p>
          </div>
          <div className="in-grid c3">
            {australianIndustries.map((item, i) => (
              <div className="in-card lift" key={item.name} data-rv>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>
      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">FAQ · Australia</p>
              <h2 id="faq-au-heading" className="fill">
                Frequently asked questions — web design Australia
              </h2>
            </div>
            <div className="mkt-faq" data-rv>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>
      <MotionSection>
        <div className="wrap">
          <p className="mkt-note" data-rv>
            Selling into the Emirates as well? See our{" "}
            <Link href="/ae/en/web-design-sharjah/">
              web design for Sharjah &amp; Ajman businesses
            </Link>{" "}
            — the same remote process, with AED pricing.
          </p>
        </div>
      </MotionSection>
      <MotionSection className="cta-sec">
        <div className="wrap">
          <div className="cta" data-rv="scale">
            <div className="glow" aria-hidden="true" />
            <div className="cta-in">
              <div>
                <p className="eyebrow">Australia</p>
                <h2 id="au-cta-heading">
                  Ready to launch your Australian <span className="dim">business website?</span>
                </h2>
                <p>
                  Get in touch for a clear recommendation and transparent pricing. We work entirely
                  remotely with Australian businesses — fast, reliable and personal.
                </p>
                <div className="mkt-contact">
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.pakistan.digits,
                      "Hi Novalix, I'd like to discuss a website for my Australian business.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Pakistan · {businessIdentity.whatsapp.pakistan.phone}
                  </a>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.belgium.digits,
                      "Hi Novalix, I'd like to discuss a website for my Australian business.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Belgium · {businessIdentity.whatsapp.belgium.phone}
                  </a>
                  <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
                </div>
              </div>
              <div className="cta-actions">
                <Link className="btn btn-red" href="/contact?market=australia">
                  Get a Free Quote <Chip />
                </Link>
                <Link className="btn btn-ghost" href="/projects">
                  View Our Projects <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
