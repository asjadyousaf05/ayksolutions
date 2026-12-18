import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Chip, MotionSection } from "@/components/home/motion-lower";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";
import "../../../inner.css";
import "../../../markets.css";

const domain = "https://www.novalix.tech";
const canonicalUrl = `${domain}/be/fr/creation-site-web-belgique/`;

export const metadata: Metadata = {
  title: "Création Site Web Belgique pour Petites Entreprises | Novalix",
  description:
    "Création de sites web professionnels pour petites entreprises en Belgique. Design responsive, livraison rapide et tarifs transparents. Lancez votre présence en ligne avec Novalix.",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "fr-BE": canonicalUrl,
      "en-BE": `${domain}/be/en/web-design-belgium/`,
      "nl-BE": `${domain}/be/nl/webdesign-belgie/`,
    },
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Création Site Web Belgique pour Petites Entreprises | Novalix",
    description: "Création de sites web professionnels pour petites entreprises en Belgique.",
    url: canonicalUrl,
    locale: "fr_BE",
  },
};

const inclus = [
  "Design responsive et mobile-first",
  "Présentation claire de vos services",
  "Intégration WhatsApp et email",
  "Formulaires de contact et de réservation",
  "Structure optimisée pour les moteurs de recherche",
  "Configuration Google Analytics",
  "Optimisation des performances et sécurité",
  "Assistance après la mise en ligne",
  "Tarification transparente — sans frais cachés",
  "Contenu disponible en français, néerlandais et anglais",
];

const villes = [
  "Bruxelles",
  "Anvers",
  "Gand",
  "Bruges",
  "Louvain",
  "Liège",
  "Charleroi",
  "Namur",
  "Malines",
  "Hasselt",
];

const faqs = [
  {
    q: "Combien coûte la création d'un site web pour une petite entreprise en Belgique ?",
    a: "Nos formules de site web commencent aux tarifs indiqués sur notre page de tarifs. Le total final dépend des pages, des fonctionnalités, des langues et des intégrations dont vous avez besoin, et nous le confirmons par écrit avant le début des travaux, sans frais cachés.",
  },
  {
    q: "En combien de temps peut-on lancer mon site web en Belgique ?",
    a: "Les sites vitrine standard peuvent être mis en ligne en aussi peu que sept jours ouvrables, une fois le contenu, la portée et les ressources validés. Les projets plus complexes prennent généralement entre trois et six semaines.",
  },
  {
    q: "Créez-vous des sites web bilingues ou trilingues pour les entreprises belges ?",
    a: "Oui. Nous concevons des sites web multilingues en français, néerlandais et anglais pour servir les trois communautés linguistiques de Belgique.",
  },
  {
    q: "Travaillez-vous avec des entreprises situées en dehors de Bruxelles ?",
    a: "Nous collaborons à distance avec des entreprises dans toute la Belgique — Bruxelles, Anvers, Gand, Liège, Charleroi, Bruges et ailleurs. Toutes les communications et validations se font en ligne.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Création Site Web Belgique pour Petites Entreprises | Novalix",
      description:
        "Création de sites web professionnels pour petites entreprises en Belgique. Design responsive, livraison rapide et tarifs transparents.",
      inLanguage: "fr-BE",
      isPartOf: { "@id": `${domain}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: domain },
        { "@type": "ListItem", position: 2, name: "Belgique" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Création site web Belgique",
          item: canonicalUrl,
        },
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

export default function CreationSiteWebBelgiquePage() {
  return (
    <div className="nvx inner" lang="fr-BE">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="in-hero mkt-hero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Accueil</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Belgique</span>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>Création site web</span>
          </nav>
          <div className="mkt-langs">
            <Link href="/be/en/web-design-belgium/">English</Link>
            <span aria-current="page">Français</span>
            <Link href="/be/nl/webdesign-belgie/">Nederlands</Link>
          </div>
          <p className="eyebrow">Création site web Belgique</p>
          <h1 id="be-fr-h1">
            Création de site web professionnel pour les entreprises{" "}
            <span className="dim">en Belgique.</span>
          </h1>
          <div className="rule" />
          <div className="row">
            <p>
              Nous aidons les startups, commerces locaux et prestataires de services belges à se
              doter d'un site web crédible, responsive et optimisé pour attirer des contacts
              qualifiés. Livraison rapide. Tarification claire. Accompagnement après la mise en
              ligne.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact?market=belgium">
                Obtenir une consultation gratuite <Chip />
              </Link>
              <a
                className="btn btn-ghost"
                href="https://wa.me/32466317714?text=Bonjour%20Novalix%2C%20je%20souhaite%20discuter%20d%27un%20projet%20de%20site%20web%20en%20Belgique."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <Chip />
              </a>
              <Link className="btn btn-ghost" href="/projects">
                Voir nos réalisations <Chip />
              </Link>
            </div>
          </div>
          <figure className="in-hero-media tall">
            <Image
              src="/home/market-belgium.jpg"
              alt="Cafés et commerces le long d'un canal à Gand, au crépuscule"
              width={1600}
              height={686}
              sizes="(max-width: 920px) 100vw, 1330px"
              priority
            />
            <figcaption>
              <b>Gand</b> · De Bruxelles à Liège, en français, néerlandais et anglais
            </figcaption>
          </figure>
        </div>
      </header>
      <MotionSection>
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Ce qui est inclus</p>
              <h2 id="inclus-heading" className="fill">
                Ce qui est inclus dans notre service de création de site web en Belgique
              </h2>
            </div>
            <p>
              Chaque site que nous livrons est conçu autour de vos objectifs commerciaux — pas d'un
              modèle générique.
            </p>
          </div>
          <ul className="in-checks mkt-included" data-rv>
            {inclus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </MotionSection>
      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <div>
              <p className="eyebrow">Villes desservies</p>
              <h2 id="villes-heading" className="fill">
                Nous accompagnons les entreprises dans toute la Belgique
              </h2>
            </div>
          </div>
          <ul className="mkt-cities" data-rv>
            {villes.map((c) => (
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
              <p className="eyebrow">Questions fréquentes</p>
              <h2 id="faq-fr-heading" className="fill">
                Questions fréquentes — création site web Belgique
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
                <p className="eyebrow">Belgique</p>
                <h2 id="fr-contact-heading">
                  Prêt à lancer votre <span className="dim">projet de site web ?</span>
                </h2>
                <p>
                  Contactez-nous pour recevoir une recommandation claire et une tarification
                  transparente pour votre entreprise en Belgique.
                </p>
                <div className="mkt-contact">
                  <b>Contact commercial en Belgique</b>
                  <span>
                    {businessIdentity.streetAddress}, {businessIdentity.postalCode}{" "}
                    {businessIdentity.cityFr}, {businessIdentity.country}
                  </span>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.belgium.digits,
                      "Bonjour Novalix, je souhaite discuter d'un projet de site web en Belgique.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Belgique · {businessIdentity.whatsapp.belgium.phone}
                  </a>
                  <a
                    href={whatsappLink(
                      businessIdentity.whatsapp.pakistan.digits,
                      "Bonjour Novalix, je souhaite discuter d'un projet de site web en Belgique.",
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
                  Consultation gratuite <Chip />
                </Link>
                <Link className="btn btn-ghost" href="/projects">
                  Voir nos réalisations <Chip />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
