import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/be/en/web-design-belgium/`;

export const metadata: Metadata = {
  title: "Web Design Belgium for Small Businesses | Novalix",
  description:
    "Professional small-business websites in Belgium with mobile-first design, clear pricing and fast delivery. Build trust and launch your online presence with Novalix.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "en-BE": canonicalUrl,
      "fr-BE": `${domain}/be/fr/creation-site-web-belgique/`,
      "nl-BE": `${domain}/be/nl/webdesign-belgie/`,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Web Design Belgium for Small Businesses | Novalix",
    description:
      "Professional small-business websites in Belgium with mobile-first design, clear pricing and fast delivery.",
    url: canonicalUrl,
    locale: "en_BE",
  },
};

const included = [
  "Custom mobile-first responsive design",
  "Clear service and product presentation",
  "WhatsApp and email contact integration",
  "Enquiry and booking forms",
  "Search-engine-ready site structure",
  "Google Analytics setup",
  "Performance and security optimisation",
  "Post-launch support",
  "Transparent pricing — no hidden costs",
  "Professional business email guidance",
];

const belCities = [
  { city: "Brussels", fr: "Bruxelles", nl: "Brussel" },
  { city: "Antwerp", fr: "Anvers", nl: "Antwerpen" },
  { city: "Ghent", fr: "Gand", nl: "Gent" },
  { city: "Bruges", fr: "Bruges", nl: "Brugge" },
  { city: "Leuven", fr: "Louvain", nl: "Leuven" },
  { city: "Liège", fr: "Liège", nl: "Luik" },
  { city: "Charleroi", fr: "Charleroi", nl: "Charleroi" },
  { city: "Namur", fr: "Namur", nl: "Namen" },
  { city: "Mechelen", fr: "Malines", nl: "Mechelen" },
  { city: "Hasselt", fr: "Hasselt", nl: "Hasselt" },
];

const faqs = [
  {
    q: "How much does a small business website cost in Belgium?",
    a: "Our website packages start from the prices listed on our pricing page. The final total depends on the pages, features, languages and integrations you need, and we confirm it in a clear written proposal before work starts, with no hidden costs.",
  },
  {
    q: "How quickly can you build a website for my Belgian business?",
    a: "Eligible standard business websites can launch in as little as seven days after content, scope and assets are confirmed. Larger projects with custom features typically take three to six weeks.",
  },
  {
    q: "Can you build websites in French and Dutch for Belgian businesses?",
    a: "Yes. We can build multilingual websites in English, French and Dutch to serve all three Belgian language communities.",
  },
  {
    q: "Do you work with businesses across all of Belgium?",
    a: "We work remotely with businesses across Belgium — Brussels, Antwerp, Ghent, Liège, Charleroi, Bruges and beyond. All communication, reviews and approvals happen online.",
  },
  {
    q: "What types of businesses do you work with in Belgium?",
    a: "We work with startups, service businesses, restaurants, retail shops, clinics, consultants, construction companies, beauty businesses and any small to medium enterprise that needs a professional digital presence.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Web Design Belgium for Small Businesses | Novalix",
      description:
        "Professional small-business websites in Belgium with mobile-first design, clear pricing and fast delivery.",
      inLanguage: "en-BE",
      isPartOf: { "@id": `${domain}/#website` },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: domain },
        { "@type": "ListItem", position: 2, name: "Belgium" },
        { "@type": "ListItem", position: 3, name: "Web Design Belgium", item: canonicalUrl },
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
      name: "Web Design Belgium",
      provider: { "@id": `${domain}/#organization` },
      areaServed: { "@type": "Country", name: "Belgium" },
      description:
        "Professional website design and development for small businesses in Belgium. Mobile-first, conversion-focused and delivered fast.",
      url: canonicalUrl,
    },
  ],
};

export default function WebDesignBelgiumPage() {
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
            <span>Belgium</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Web Design</span>
          </nav>
          <div className="mkt-langs">
            <span aria-current="page">English</span>
            <Link href="/be/fr/creation-site-web-belgique/">Français</Link>
            <Link href="/be/nl/webdesign-belgie/">Nederlands</Link>
          </div>
          <p className="eyebrow">Web design Belgium</p>
          <h1 id="be-en-h1">
            Professional web design for small businesses <span className="dim">in Belgium.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              We help Belgian startups, local businesses and service providers build credible,
              mobile-friendly websites that attract enquiries and present their services
              professionally. Fast delivery. Transparent pricing. Genuine support after launch.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact?market=belgium">
                Get Your Free Consultation <Chip />
              </Link>
              <a
                className="btn btn-ghost"
                href="https://wa.me/32466317714?text=Hi%20Novalix%2C%20I%27d%20like%20to%20discuss%20a%20project%20in%20Belgium."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us <Chip />
              </a>
              <Link className="btn btn-ghost" href="/projects">
                View Our Work <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-belgium.jpg"
              alt="Canal-side cafes and small businesses in Ghent at dusk"
              width={1600}
              height={686}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>Ghent</b> · Brussels to Liège, in English, French and Dutch
            </figcaption>
          </figure>
        </div>
      </header>
      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">What's included</p>
              <h2 id="included-heading" className="fill">
                What is included in our Belgium website service
              </h2>
            </div>
            <p>
              Every website we deliver is designed around your business goals — not a generic
              template.
            </p>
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
              <p className="eyebrow">The problem</p>
              <h2 id="problem-be-heading" className="fill">
                Is your current website losing potential customers?
              </h2>
            </div>
            <p>
              Visitors make quick decisions about a business. If your website is slow, difficult to
              use on mobile, outdated or unclear about what you offer, potential customers may leave
              before contacting you.
            </p>
          </div>
          <div className="mkt-panel" data-rv="scale">
            <div className="glow" aria-hidden="true" />
            <h3>We turn your website into a business asset.</h3>
            <p>
              Novalix creates websites that present your Belgian business professionally, explain
              your services clearly and guide visitors toward enquiries, bookings and purchases.
            </p>
            <Link className="btn btn-red" href="/contact?market=belgium">
              Request a Website Quote <Chip />
            </Link>
          </div>
        </div>
      </MotionSection>
      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Coverage</p>
              <h2 id="cities-heading" className="fill">
                Serving small businesses across Belgium
              </h2>
            </div>
            <p>
              We work remotely with businesses throughout Belgium. No matter where your business is
              located, you can access the same quality website service.
            </p>
          </div>
          <ul className="mkt-cities" data-rv>
            {belCities.map(({ city, fr, nl }) => (
              <li key={city}>
                <MapPin size={15} aria-hidden="true" />
                {city}
                <small>
                  / {fr} / {nl}
                </small>
              </li>
            ))}
          </ul>
          <h2 id="related-services-heading" style={{ fontSize: 28, margin: "72px 0 28px" }}>
            Website services for Belgian businesses
          </h2>
          <div className="mkt-cities" data-rv>
            {[
              { label: "Small Business Websites", href: "/services/custom-websites/" },
              { label: "Website Redesign", href: "/services/wordpress/" },
              { label: "Shopify & E-commerce", href: "/services/shopify-ecommerce/" },
              { label: "Web Applications", href: "/services/web-apps/" },
              { label: "Website Maintenance", href: "/services/custom-software/" },
            ].map(({ label, href }) => (
              <Link key={label} href={href}>
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </MotionSection>
      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">FAQ · Belgium</p>
              <h2 id="faq-be-heading" className="fill">
                Frequently asked questions — web design Belgium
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
      <MotionSection className="cta-sec">
        <div className="wrap">
          <div className="cta" data-rv="scale">
            <div className="glow" aria-hidden="true" />
            <div className="cta-in">
              <div>
                <p className="eyebrow">Belgium</p>
                <h2 id="be-contact-heading">
                  Ready to discuss your <span className="dim">website project?</span>
                </h2>
                <p>
                  Contact us to receive a clear recommendation and transparent pricing for your
                  Belgian business website.
                </p>
                <div className="mkt-contact">
                  <b>{businessIdentity.addressLabel}</b>
                  <span>
                    {businessIdentity.streetAddress}, {businessIdentity.postalCode}{" "}
                    {businessIdentity.cityFr}, {businessIdentity.country}
                  </span>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.belgium.digits,
                      "Hi Novalix, I'd like to discuss a project in Belgium.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Belgium · {businessIdentity.whatsapp.belgium.phone}
                  </a>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.pakistan.digits,
                      "Hi Novalix, I'd like to discuss a project in Belgium.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Pakistan · {businessIdentity.whatsapp.pakistan.phone}
                  </a>
                  <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
                </div>
              </div>
              <div className="cta-actions">
                <Link className="btn btn-red" href="/contact?market=belgium">
                  Get a Free Consultation <Chip />
                </Link>
                <Link className="btn btn-ghost" href="/projects">
                  View Our Work <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
