import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/sa/en/web-design-saudi-arabia/`;

export const metadata: Metadata = {
  title: "Web Design Saudi Arabia for Growing Businesses | Novalix",
  description:
    "Launch a fast, modern and bilingual-ready business website in Saudi Arabia. Novalix creates websites that build trust and generate customer enquiries.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "en-SA": canonicalUrl,
      "ar-SA": `${domain}/sa/ar/`,
      "x-default": canonicalUrl,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Web Design Saudi Arabia for Growing Businesses | Novalix",
    description:
      "Fast, modern and bilingual-ready business websites for companies in Saudi Arabia.",
    url: canonicalUrl,
    locale: "en_SA",
  },
};

const included = [
  "Custom mobile-first responsive design",
  "Arabic and English bilingual capability",
  "Right-to-left (RTL) layout support",
  "WhatsApp and email integration",
  "Enquiry and booking forms",
  "Search-engine-ready site structure",
  "Google Analytics setup",
  "Ecommerce and payment integration",
  "Performance and security optimisation",
  "Post-launch support",
];

const saudiCities = [
  "Riyadh",
  "Jeddah",
  "Mecca",
  "Medina",
  "Dammam",
  "Khobar",
  "Dhahran",
  "Tabuk",
  "Abha",
  "Najran",
];

const saudiSectors = [
  {
    name: "Retail & E-commerce",
    desc: "Online stores and product catalogues optimised for Saudi shoppers.",
  },
  { name: "Real Estate", desc: "Property listings, virtual tours and agent enquiry systems." },
  {
    name: "Restaurants & Hospitality",
    desc: "Menu showcases, online reservations and WhatsApp ordering.",
  },
  {
    name: "Professional Services",
    desc: "Law firms, consultancies, clinics and financial advisors.",
  },
  {
    name: "Construction & Contracting",
    desc: "Project galleries, certifications and quotation forms.",
  },
  { name: "Education & Training", desc: "Course listings, enrollment forms and student portals." },
];

const faqs = [
  {
    q: "Do you build Arabic and English bilingual websites for Saudi businesses?",
    a: "Yes. We build fully bilingual websites with proper right-to-left (RTL) Arabic layout, Arabic typography and Arabic metadata. Both English and Arabic versions are search-engine optimised.",
  },
  {
    q: "How much does a business website cost in Saudi Arabia?",
    a: "Our website packages start from the prices listed on our pricing page. The final total depends on the pages, features, language versions and integrations you need, and we confirm it in a clear written proposal before work starts, with no hidden charges.",
  },
  {
    q: "How quickly can you deliver a website for a Saudi business?",
    a: "Eligible standard business websites can launch in as little as seven days after content, scope and required assets are confirmed. Larger or multilingual projects typically take three to six weeks.",
  },
  {
    q: "Can you integrate Saudi payment gateways and ecommerce features?",
    a: "Yes. We can integrate local and international payment solutions, Shopify, and custom ecommerce functionality suitable for the Saudi market.",
  },
  {
    q: "Do you work remotely with businesses across Saudi Arabia?",
    a: "Yes. We work with businesses in Riyadh, Jeddah, Dammam, Khobar and across all regions of Saudi Arabia. All collaboration, reviews and approvals happen online.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Web Design Saudi Arabia for Growing Businesses | Novalix",
      inLanguage: "en-SA",
      isPartOf: { "@id": `${domain}/#website` },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: domain },
        { "@type": "ListItem", position: 2, name: "Web Design Saudi Arabia", item: canonicalUrl },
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
      name: "Web Design Saudi Arabia",
      provider: { "@id": `${domain}/#organization` },
      areaServed: { "@type": "Country", name: "Saudi Arabia" },
      description:
        "Professional website design and development for businesses in Saudi Arabia. Bilingual Arabic-English, mobile-first and conversion-focused.",
      url: canonicalUrl,
    },
  ],
};

export default function WebDesignSaudiArabiaPage() {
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
            <span>Saudi Arabia</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Web Design</span>
          </nav>
          <div className="mkt-langs">
            <span aria-current="page">English</span>
            <Link href="/sa/ar/" lang="ar" dir="rtl">
              العربية
            </Link>
          </div>
          <p className="eyebrow">Web design Saudi Arabia</p>
          <h1 id="sa-en-h1">
            Professional websites for businesses <span className="dim">in Saudi Arabia.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              We build fast, modern and bilingual-ready business websites for growing companies in
              Saudi Arabia. Arabic and English capability, mobile-first design, and genuine support
              after launch — delivered remotely to businesses across the Kingdom.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact?market=saudi-arabia">
                Get Your Free Consultation <Chip />
              </Link>
              <a
                className="btn btn-ghost"
                href="https://wa.me/923275110501?text=Hi%20Novalix%2C%20I%27d%20like%20to%20discuss%20a%20website%20project%20for%20my%20business%20in%20Saudi%20Arabia."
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
              src="/home/market-saudi.jpg"
              alt="Riyadh business district and boulevard at dusk"
              width={1600}
              height={686}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>Riyadh</b> · Arabic and English, across the Kingdom
            </figcaption>
          </figure>
        </div>
      </header>
      <MotionSection>
        <div className="wrap">
          <div className="mkt-bi">
            <div data-rv>
              <p className="eyebrow">Bilingual Arabic–English</p>
              <h2 id="bilingual-heading" className="fill">
                Arabic and English websites for the Saudi market
              </h2>
              <p className="lede">
                We build fully bilingual websites with proper right-to-left Arabic layout, Arabic
                typography and Arabic metadata. Reach your Saudi audience in both languages — each
                version professionally designed and search-engine optimised.
              </p>
              <div className="mkt-sample">
                <div dir="rtl" lang="ar">
                  <small>عربي · نص من اليمين إلى اليسار</small>
                  <p>تصميم احترافي للمواقع الإلكترونية</p>
                </div>
                <div>
                  <small>English · Left to right</small>
                  <p>Professional website design</p>
                </div>
              </div>
              <Link className="btn btn-dark" href="/sa/ar/" lang="ar" dir="rtl">
                عرض الصفحة العربية <Chip />
              </Link>
            </div>
            <ul className="in-checks mkt-included" style={{ gridTemplateColumns: "1fr" }} data-rv>
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </MotionSection>
      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Sectors</p>
              <h2 id="sectors-heading" className="fill">
                Industries we serve in Saudi Arabia
              </h2>
            </div>
            <p>We work with businesses across a wide range of sectors throughout the Kingdom.</p>
          </div>
          <div className="in-grid c3">
            {saudiSectors.map((item, i) => (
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
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Coverage</p>
              <h2 id="sa-cities-heading" className="fill">
                Serving businesses across Saudi Arabia
              </h2>
            </div>
          </div>
          <ul className="mkt-cities" data-rv>
            {saudiCities.map((city) => (
              <li key={city}>
                <MapPin size={15} aria-hidden="true" />
                {city}
              </li>
            ))}
          </ul>
          <p className="mkt-note">
            We work remotely with businesses in all regions of Saudi Arabia. No travel required.
          </p>
        </div>
      </MotionSection>
      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">FAQ · Saudi Arabia</p>
              <h2 id="faq-sa-heading" className="fill">
                Frequently asked questions — web design Saudi Arabia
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
                <p className="eyebrow">Saudi Arabia</p>
                <h2 id="sa-cta-heading">
                  Ready to launch your Saudi <span className="dim">business website?</span>
                </h2>
                <p>
                  Contact us for a clear recommendation, transparent pricing and fast delivery for
                  your Saudi Arabia website project.
                </p>
                <div className="mkt-contact">
                  <b>{businessIdentity.addressLabel}</b>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.pakistan.digits,
                      "Hi Novalix, I'd like to discuss a website project for my business in Saudi Arabia.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Pakistan · {businessIdentity.whatsapp.pakistan.phone}
                  </a>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.belgium.digits,
                      "Hi Novalix, I'd like to discuss a website project for my business in Saudi Arabia.",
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
                <Link className="btn btn-red" href="/contact?market=saudi-arabia">
                  Request a Free Consultation <Chip />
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
