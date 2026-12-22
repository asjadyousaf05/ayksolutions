import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/ae/en/web-design-sharjah/`;
const waText = "Hi Novalix, I'd like to discuss a website for my Sharjah business.";

export const metadata: Metadata = {
  title: "Web Design Sharjah | Website Development for Sharjah & Ajman Businesses | Novalix",
  description:
    "Professional web design for Sharjah and Ajman small businesses: mobile-first websites, ecommerce stores, Arabic and English pages, blogs and SEO that bring free enquiries. Remote team, WhatsApp-first, transparent AED pricing.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "en-AE": canonicalUrl,
      "ar-AE": `${domain}/ae/ar/web-design-sharjah/`,
      "x-default": canonicalUrl,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Web Design Sharjah | Novalix",
    description:
      "Websites and online stores for Sharjah & Ajman businesses that bring free enquiries from Google. Remote team, WhatsApp-first, transparent pricing.",
    url: canonicalUrl,
    locale: "en_AE",
  },
};

const included = [
  "Custom mobile-first design, built for how Sharjah customers actually browse",
  "Service and product pages written to turn visitors into enquiries",
  "WhatsApp click-to-chat on every page — where UAE buyers already talk",
  "Enquiry forms that reach you instantly, by email and WhatsApp",
  "Arabic and English versions when your customers need both",
  "Blog and SEO structure so Google can find you without ad spend",
  "Google Maps, analytics and Search Console set up for you",
  "Fast loading on UAE mobile networks, tested before launch",
  "Transparent fixed pricing — agreed in writing before work starts",
  "Ongoing care, updates and support after launch",
];

const industries = [
  {
    name: "Trading & Distribution",
    desc: "Sharjah runs on trade. Product catalogues, brand pages and enquiry forms that help mainland and free-zone trading companies win buyers beyond their existing network.",
  },
  {
    name: "Ecommerce & Retail",
    desc: "Online stores for Sharjah retailers who sell across the UAE — Shopify or custom builds with local payment options, delivery zones and Arabic product pages where they matter.",
  },
  {
    name: "Clinics & Healthcare",
    desc: "Appointment-ready websites for clinics, dental practices and wellness centres in Al Majaz, Al Qasimia and across the emirate, with doctor profiles and booking enquiries.",
  },
  {
    name: "Real Estate & Property",
    desc: "Listing-ready websites for Sharjah brokers and property managers, with area pages for Al Nahda, Muwaileh, Aljada and the waterfront communities buyers search for.",
  },
  {
    name: "Restaurants & Cafes",
    desc: "Menus, reservations and Google visibility for restaurants and cafes along Buhaira Corniche and Al Majaz — built for the phone-first way diners choose where to eat.",
  },
  {
    name: "Services & Contracting",
    desc: "Quote-driven websites for maintenance, cleaning, pest control, fit-out and contracting firms, with service-area pages that match how customers search in Sharjah and Ajman.",
  },
];

const pricing = [
  {
    name: "Business Growth Website",
    aed: "AED 2,567",
    usd: "from $699",
    desc: "A complete business website with service pages, enquiry forms, WhatsApp integration, blog and SEO structure — everything a Sharjah service or trading business needs to be found on Google.",
  },
  {
    name: "Ecommerce Store",
    aed: "AED 3,302",
    usd: "from $899",
    desc: "A full online store for selling across the UAE: products, payments, delivery setup and Arabic product pages where your customers need them.",
  },
  {
    name: "AI Lead Automation",
    aed: "AED 1,833",
    usd: "from $499",
    desc: "Automated follow-up for the enquiries your website brings in, so no WhatsApp message or form submission waits unanswered overnight.",
  },
  {
    name: "Website Care",
    aed: "AED 217 / month",
    usd: "$59 / month",
    desc: "Hosting care, updates, security checks and small changes handled for you. Ecommerce care is AED 364 / month ($99).",
  },
];

const proof = [
  {
    name: "EBN AL ARAB — Jeddah, Saudi Arabia",
    desc: "A Gulf client in the same time zone as Sharjah: a full service website for a porta-cabin and modular-buildings company, with service and city pages built for Google enquiries.",
    href: "/projects/ebn-al-arab",
  },
  {
    name: "Climate Care Australia",
    desc: "A local-services website built for one city's searchers — service pages, suburb coverage and enquiry forms designed to rank locally and convert.",
    href: "/projects",
  },
  {
    name: "Dine3D — our own product",
    desc: "Our restaurant platform with interactive 3D menus, built and run by the same team that would build your website. We ship our own software, not just client sites.",
    href: "https://dine3d.app",
  },
  {
    name: "Tool Mixo — our own platform",
    desc: "A 109-tool web platform in 8 languages, engineered for speed and search visibility. The SEO discipline we apply to our own products goes into every client site.",
    href: "/projects/toolmixo",
  },
];

const faqs = [
  {
    q: "How much does a website cost in Sharjah?",
    a: "Our Business Growth website starts at AED 2,567 ($699) and an ecommerce store at AED 3,302 ($899), with the exact total confirmed in writing before work starts. You will find AED 999 template offers in Sharjah, but they rarely include the blog, SEO structure and enquiry setup that bring free customers from Google — that is what our price covers.",
  },
  {
    q: "Are you based in Sharjah?",
    a: "No — and we will not pretend otherwise. Novalix is a remote software team serving Sharjah and Ajman businesses online. The UAE is one hour behind our working day, so messages, reviews and approvals happen inside your business hours, mostly on WhatsApp. You get a software-house build without paying for a Sharjah office's rent in your invoice.",
  },
  {
    q: "Can my website be in Arabic and English?",
    a: "Yes. Sharjah buyers often search in English, but Arabic pages build trust and reach customers competitors miss. We build proper Arabic versions with right-to-left layout — not an auto-translate button — and we will tell you honestly when English-only is enough for your market.",
  },
  {
    q: "How long does a Sharjah business website take?",
    a: "A standard business website can launch in as little as seven days once content and scope are confirmed. Ecommerce stores and bilingual sites typically take three to six weeks. You see progress on a live preview link throughout, not a surprise at the end.",
  },
  {
    q: "Will my website rank on Google in Sharjah?",
    a: "Nobody honest can guarantee a ranking, and you should be careful with anyone who does. What we build is the foundation rankings come from: fast pages, clear service and area content, a blog structure for ongoing articles, and correct technical setup. Then we can keep publishing for you, because steady content is what moves a Sharjah business up Google over months.",
  },
  {
    q: "Do you also serve Ajman?",
    a: "Yes. Ajman businesses are served from this same page and process — same pricing, same WhatsApp-first communication, same seven-day standard launch. If your customers are split between Sharjah and Ajman, we structure your service-area pages to cover both emirates properly.",
  },
  {
    q: "What do you need from me to start?",
    a: "A WhatsApp conversation about your business, your services and the customers you want. We reply with a clear recommendation and fixed price, prepare a free concept direction, and only start building once you approve. Payment is staged, so you are never paying everything upfront for work you have not seen.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Web Design Sharjah | Novalix",
      inLanguage: "en-AE",
      isPartOf: { "@id": `${domain}/#website` },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: domain },
        { "@type": "ListItem", position: 2, name: "Web Design Sharjah", item: canonicalUrl },
      ],
    },
    {
      "@type": "Service",
      name: "Web Design Sharjah",
      serviceType: "Website design and development",
      provider: { "@id": `${domain}/#organization` },
      areaServed: [
        { "@type": "City", name: "Sharjah" },
        { "@type": "City", name: "Ajman" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      description:
        "Professional website design for Sharjah and Ajman small businesses: mobile-first websites, ecommerce stores, Arabic and English pages, blogs and SEO. Delivered remotely, WhatsApp-first.",
      url: canonicalUrl,
      offers: pricing.map((p) => ({
        "@type": "Offer",
        name: p.name,
        priceCurrency: "USD",
        price: p.usd.replace(/[^0-9]/g, ""),
        description: `${p.name} — ${p.aed} (${p.usd})`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function SharjahWebDesignPage() {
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
            <span>UAE</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Web Design Sharjah</span>
          </nav>

          <div className="mkt-langs">
            <span aria-current="page">English</span>
            <Link href="/ae/ar/web-design-sharjah/" lang="ar" dir="rtl">
              العربية
            </Link>
          </div>
          <p className="eyebrow">Remote team serving Sharjah &amp; Ajman</p>
          <h1 id="ae-h1">
            Web design in Sharjah that brings you <span className="dim">free enquiries.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              We build websites and online stores for Sharjah and Ajman businesses that want
              customers from Google, not just a page on the internet — mobile-first design, WhatsApp
              enquiries on every page, Arabic and English where your buyers need both, and a blog
              and SEO structure that keeps bringing free enquiries after launch. Transparent pricing
              from AED 2,567, agreed in writing before we start.
            </p>
            <div className="in-ctas">
              <a
                className="btn btn-red"
                href={whatsappLink(businessIdentity.whatsapp.pakistan.digits, waText)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us <Chip />
              </a>
              <Link className="btn btn-ghost" href="/contact?market=sharjah">
                Get a Free Concept <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/projects">
                View Our Work <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-sharjah.jpg"
              alt="Sharjah skyline across Khalid Lagoon at dusk, with waterfront cafes in the foreground"
              width={1600}
              height={685}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>Sharjah</b> · Businesses across Sharjah &amp; Ajman, served remotely
            </figcaption>
          </figure>
        </div>
      </header>

      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">What&apos;s included</p>
              <h2 id="ae-included-heading" className="fill">
                What every Sharjah business website includes
              </h2>
            </div>
            <p>
              Not a template with your logo dropped in. A website structured around how Sharjah
              customers search, compare and message — on their phones, mostly on WhatsApp.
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
              <p className="eyebrow">Industries</p>
              <h2 id="ae-industries-heading" className="fill">
                Built for how Sharjah businesses sell
              </h2>
            </div>
            <p>
              Trading companies, clinics, retailers, brokers and service firms — each gets pages
              shaped around its own buyers, not a generic brochure.
            </p>
          </div>
          <div className="in-grid c3">
            {industries.map((item, i) => (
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
              <p className="eyebrow">Pricing in AED</p>
              <h2 id="ae-pricing-heading" className="fill">
                Honest prices, agreed before we start
              </h2>
            </div>
            <p>
              Our published prices converted to dirhams at the fixed AED–USD rate. Billing is in
              USD; the AED figures are what that means for your budget. No hidden costs, and the
              total is confirmed in writing first.
            </p>
          </div>
          <div className="in-grid c2 mkt-pricing">
            {pricing.map((p) => (
              <div className="in-card" key={p.name} data-rv>
                <h3>{p.name}</h3>
                <p className="mkt-price">
                  <b>{p.aed}</b> <span>({p.usd})</span>
                </p>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="mkt-note" data-rv>
            Custom software, POS and inventory systems are quoted after a free scoping call. See{" "}
            <Link href="/pricing">full pricing</Link> or message us on WhatsApp for a fixed quote
            for your business.
          </p>
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Proof, not promises</p>
              <h2 id="ae-proof-heading" className="fill">
                Real work you can open and check
              </h2>
            </div>
            <p>
              No invented reviews, no borrowed logos. A Gulf client in your time zone, a
              local-services build, and two products we run ourselves.
            </p>
          </div>
          <div className="in-grid c2">
            {proof.map((item) => (
              <div className="in-card lift" key={item.name} data-rv>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <p className="mkt-proof-link">
                  {item.href.startsWith("http") ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      Visit the live site →
                    </a>
                  ) : (
                    <Link href={item.href}>See the case study →</Link>
                  )}
                </p>
              </div>
            ))}
          </div>
          <p className="mkt-note" data-rv>
            We also serve businesses in{" "}
            <Link href="/sa/en/web-design-saudi-arabia/">Saudi Arabia</Link>,{" "}
            <Link href="/au/en/small-business-web-design/">Australia</Link> and{" "}
            <Link href="/be/en/web-design-belgium/">Belgium</Link> — the same remote process,
            adjusted for each market.
          </p>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">FAQ · Sharjah &amp; Ajman</p>
              <h2 id="faq-ae-heading" className="fill">
                Questions Sharjah business owners ask us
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
                <p className="eyebrow">Sharjah &amp; Ajman</p>
                <h2 id="ae-cta-heading">
                  Ready for a website that <span className="dim">brings enquiries?</span>
                </h2>
                <p>
                  Message us on WhatsApp with your business and the customers you want. You will get
                  a clear recommendation, a fixed price and a free concept direction — inside your
                  business hours.
                </p>
                <div className="mkt-contact">
                  <a
                    href={whatsappLink(businessIdentity.whatsapp.pakistan.digits, waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Pakistan · {businessIdentity.whatsapp.pakistan.phone}
                  </a>
                  <a
                    href={whatsappLink(businessIdentity.whatsapp.belgium.digits, waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Belgium · {businessIdentity.whatsapp.belgium.phone}
                  </a>
                  <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
                </div>
              </div>
              <div className="cta-actions">
                <a
                  className="btn btn-red"
                  href={whatsappLink(businessIdentity.whatsapp.pakistan.digits, waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us <Chip />
                </a>
                <Link className="btn btn-ghost" href="/contact?market=sharjah">
                  Get a Free Concept <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
