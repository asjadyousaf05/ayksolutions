import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/be/nl/webdesign-belgie/`;

export const metadata: Metadata = {
  title: "Webdesign België voor Kleine Bedrijven | Novalix",
  description:
    "Professioneel webdesign voor kleine bedrijven in België. Mobiel-first design, transparante prijzen en snelle oplevering. Start uw online aanwezigheid met Novalix.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "nl-BE": canonicalUrl,
      "en-BE": `${domain}/be/en/web-design-belgium/`,
      "fr-BE": `${domain}/be/fr/creation-site-web-belgique/`,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Webdesign België voor Kleine Bedrijven | Novalix",
    description:
      "Professioneel webdesign voor kleine bedrijven in België. Mobiel-first design, transparante prijzen en snelle oplevering.",
    url: canonicalUrl,
    locale: "nl_BE",
  },
};

const inbegrepen = [
  "Responsief mobiel-first design",
  "Duidelijke presentatie van uw diensten",
  "WhatsApp- en e-mailintegratie",
  "Contact- en reservatieformulieren",
  "Zoekmachineoptimalisatie (SEO)",
  "Google Analytics-configuratie",
  "Prestatie- en beveiligingsoptimalisatie",
  "Ondersteuning na lancering",
  "Transparante prijzen — geen verborgen kosten",
  "Website beschikbaar in Nederlands, Frans en Engels",
];

const steden = [
  "Brussel",
  "Antwerpen",
  "Gent",
  "Brugge",
  "Leuven",
  "Luik",
  "Charleroi",
  "Namen",
  "Mechelen",
  "Hasselt",
];

const faqs = [
  {
    q: "Hoeveel kost een website laten maken in België?",
    a: "Onze websitepakketten starten vanaf de prijzen op onze prijzenpagina. Het eindtotaal hangt af van de pagina's, functies, talen en integraties die u nodig hebt, en we bevestigen het schriftelijk voordat het werk begint, zonder verborgen kosten.",
  },
  {
    q: "Hoe snel kan mijn website online zijn?",
    a: "Standaard bedrijfswebsites kunnen in slechts zeven werkdagen live gaan, nadat de inhoud, scope en benodigde bestanden zijn goedgekeurd. Complexere projecten nemen doorgaans drie tot zes weken in beslag.",
  },
  {
    q: "Maken jullie ook meertalige websites voor Belgische bedrijven?",
    a: "Ja. We bouwen meertalige websites in het Nederlands, Frans en Engels voor de drie Belgische taalgemeenschappen.",
  },
  {
    q: "Werken jullie ook buiten Brussel?",
    a: "Wij werken op afstand samen met bedrijven door heel België — Brussel, Antwerpen, Gent, Luik, Charleroi, Brugge en meer. Alle communicatie en goedkeuringen verlopen online.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Webdesign België voor Kleine Bedrijven | Novalix",
      inLanguage: "nl-BE",
      isPartOf: { "@id": `${domain}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: domain },
        { "@type": "ListItem", position: 2, name: "België" },
        { "@type": "ListItem", position: 3, name: "Webdesign België", item: canonicalUrl },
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
  ],
};

export default function WebdesignBelgiePage() {
  return (
    <div className="nvx inner" lang="nl-BE">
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
            <span>België</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Webdesign</span>
          </nav>
          <div className="mkt-langs">
            <Link href="/be/en/web-design-belgium/">English</Link>
            <Link href="/be/fr/creation-site-web-belgique/">Français</Link>
            <span aria-current="page">Nederlands</span>
          </div>
          <p className="eyebrow">Webdesign België</p>
          <h1 id="be-nl-h1">
            Professioneel webdesign voor kleine bedrijven <span className="dim">in België.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              Wij helpen Belgische startups, lokale ondernemers en dienstverleners een
              professionele, mobiel-vriendelijke website te bouwen die vertrouwen wekt en meer
              aanvragen genereert. Snelle oplevering. Transparante prijs. Ondersteuning na
              lancering.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact?market=belgium">
                Gratis consult aanvragen <Chip />
              </Link>
              <a
                className="btn btn-ghost"
                href="https://wa.me/32466317714?text=Hallo%20Novalix%2C%20ik%20wil%20graag%20een%20website%20laten%20maken%20voor%20mijn%20bedrijf%20in%20Belgi%C3%AB."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <Chip />
              </a>
              <Link className="btn btn-ghost" href="/projects">
                Bekijk ons werk <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-belgium.jpg"
              alt="Cafés en kleine bedrijven langs een gracht in Gent, in de schemering"
              width={1600}
              height={686}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>Gent</b> · Van Brussel tot Luik, in het Nederlands, Frans en Engels
            </figcaption>
          </figure>
        </div>
      </header>
      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Inbegrepen</p>
              <h2 id="inbegrepen-heading" className="fill">
                Wat is inbegrepen in onze websitedienst in België
              </h2>
            </div>
            <p>
              Elke website die wij opleveren, is ontworpen rond uw bedrijfsdoelen — geen generieke
              sjablonen.
            </p>
          </div>
          <ul className="in-checks mkt-included" data-rv>
            {inbegrepen.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </MotionSection>
      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Steden</p>
              <h2 id="steden-heading" className="fill">
                Wij werken samen met bedrijven door heel België
              </h2>
            </div>
          </div>
          <ul className="mkt-cities" data-rv>
            {steden.map((c) => (
              <li key={c}>
                <MapPin size={15} aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </MotionSection>
      <MotionSection>
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <p className="eyebrow">Veelgestelde vragen</p>
              <h2 id="faq-nl-heading" className="fill">
                Veelgestelde vragen — webdesign België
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
                <p className="eyebrow">België</p>
                <h2 id="nl-contact-heading">
                  Klaar om uw websiteproject <span className="dim">te bespreken?</span>
                </h2>
                <p>
                  Neem contact op voor een duidelijke aanbeveling en transparante prijsopgave voor
                  uw Belgisch bedrijf.
                </p>
                <div className="mkt-contact">
                  <b>Zakelijk contact in België</b>
                  <span>
                    {businessIdentity.streetAddress}, {businessIdentity.postalCode}{" "}
                    {businessIdentity.cityNl}, {businessIdentity.country}
                  </span>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.belgium.digits,
                      "Hallo Novalix, ik wil graag een website laten maken voor mijn bedrijf in België.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp België · {businessIdentity.whatsapp.belgium.phone}
                  </a>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.pakistan.digits,
                      "Hallo Novalix, ik wil graag een website laten maken voor mijn bedrijf in België.",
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
                  Gratis consult aanvragen <Chip />
                </Link>
                <Link className="btn btn-ghost" href="/projects">
                  Bekijk ons werk <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
