/**
 * Case-study detail, in the approved homepage theme.
 *
 * Dark hero with the real screenshot in a browser frame and a meta strip
 * (industry, market, what we built, live site), then the story the data
 * already carries: overview, challenge, approach, what we delivered,
 * features, and a gallery only when a project actually has one. The old
 * page showed just the overview and features, so most of caseStudies.ts
 * never reached a visitor — now it does, with no invented metrics added.
 *
 * Routes, metadata and the CreativeWork/BreadcrumbList JSON-LD are
 * unchanged from the previous version.
 */

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/home/Sections";
import { ArrowUpRightIcon, Chip, MotionSection } from "@/components/home/motion-lower";
import { projectsData, type Project } from "@/data/caseStudies";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Novalix",
    };
  }

  return {
    title: `${project.title} | Novalix Work`,
    description: project.shortDescription,
    alternates: { canonical: `https://www.novalix.tech/projects/${slug}/` },
    openGraph: {
      images: ["/opengraph-image"],
      title: `${project.title} | Novalix Work`,
      description: project.shortDescription,
      url: `https://www.novalix.tech/projects/${slug}/`,
    },
  };
}

/**
 * Industry, market and scope for the meta strip. caseStudies.ts doesn't
 * carry these as fields, so they're read off each project's own copy
 * here — nothing the data doesn't already say. A project missing from
 * this map still renders, using its category and tags.
 */
const META: Record<string, { industry: string; market: string; scope: string }> = {
  toolmixo: {
    industry: "Online tools",
    market: "Our own product · Eight languages",
    scope: "Platform, image and PDF processing, multilingual SEO",
  },
  namerankly: {
    industry: "Baby-name data",
    market: "Our own product · United States",
    scope: "Data platform, programmatic SEO, static generation",
  },
  dine3d: {
    industry: "Restaurants",
    market: "Our own product",
    scope: "POS, kitchen displays, QR menus, inventory",
  },
  "tamkeen-zone": {
    industry: "Business services",
    market: "Saudi Arabia",
    scope: "Corporate website, SEO structure, WhatsApp enquiries",
  },
  "v-prep": {
    industry: "Career preparation",
    market: "Online candidates",
    scope: "AI interview platform, structured feedback",
  },
  "royal-essence": {
    industry: "Luxury fragrance",
    market: "Pakistan",
    scope: "Shopify storefront, scent profiles, gift sets",
  },
  kitchub: {
    industry: "Kitchenware retail",
    market: "Online shoppers",
    scope: "Ecommerce storefront, reviews, fast checkout",
  },
  "ebn-al-arab": {
    industry: "Modular buildings",
    market: "Saudi Arabia",
    scope: "Industrial website, gallery, quotation forms",
  },
  "portacabins-online": {
    industry: "Modular buildings",
    market: "Saudi Arabia",
    scope: "Cabin catalogue, specifications, quote requests",
  },
  sparekart: {
    industry: "Automotive parts",
    market: "Pakistan",
    scope: "Multi-vendor marketplace, vehicle fitment search",
  },
  "sirha-decor": {
    industry: "Personalized home decor",
    market: "Online shoppers",
    scope: "Shopify store, product customizer, live previews",
  },
};

function metaFor(project: Project) {
  return (
    META[project.slug] ?? {
      industry: project.filterCategories[0] ?? project.category,
      market: project.category,
      scope: project.tags.slice(0, 3).join(", "),
    }
  );
}

function domainOf(liveUrl: string | null | undefined, fallback: string): string {
  if (!liveUrl) return fallback;
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const idx = projectsData.findIndex((p) => p.slug === project.slug);
  const nextProject = projectsData[(idx + 1) % projectsData.length];
  // Three siblings after the "next" one, wrapping around: every case study
  // ends up linked from three other case studies, not only from the
  // listing page. Case-study pages were the weakest-linked pages on the
  // site (3 inlinks each) and the bulk of Search Console's
  // discovered-not-indexed bucket.
  const moreProjects = [2, 3, 4].map(
    (offset) => projectsData[(idx + offset) % projectsData.length],
  );
  const meta = metaFor(project);
  const story = [
    { title: "The challenge", text: project.challenge },
    { title: "Our approach", text: project.approach },
    { title: "What we delivered", text: project.whatWeDelivered },
  ].filter((row): row is { title: string; text: string } => Boolean(row.text));
  const canonicalUrl = `https://www.novalix.tech/projects/${slug}/`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${canonicalUrl}#case-study`,
        name: project.title,
        description: project.shortDescription,
        url: canonicalUrl,
        author: { "@id": "https://www.novalix.tech/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.novalix.tech/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://www.novalix.tech/projects/",
          },
          { "@type": "ListItem", position: 3, name: project.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <div className="nvx inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <MotionSection className="in-hero on-dark">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb" data-rv>
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <Link href="/projects/">Projects</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{project.title}</span>
          </nav>
          <p className="eyebrow" data-rv>
            {project.category}
          </p>
          <h1 data-rv>{project.title}</h1>
          <div className="rule" aria-hidden="true" />
          <div className="row">
            <p data-rv>{project.shortDescription}</p>
            <div className="in-ctas" data-rv>
              {project.liveUrl && (
                <a
                  className="btn btn-red"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit the live site <Chip />
                </a>
              )}
              <Link className="btn btn-ghost" href="/projects/">
                All projects <Chip />
              </Link>
            </div>
          </div>

          <div className="pj-frame" data-rv="scale">
            <div className="bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <em>{domainOf(project.liveUrl, `novalix.tech/projects/${project.slug}`)}</em>
              <span className="pj-frame-status">
                <i />
                {project.status}
              </span>
            </div>
            <Image
              src={project.thumbnail}
              alt={project.altText}
              width={1600}
              height={820}
              sizes="(max-width: 920px) 100vw, 1330px"
              quality={80}
              priority
            />
          </div>

          <dl className="pj-meta" data-rv>
            <div>
              <dt>Industry</dt>
              <dd>{meta.industry}</dd>
            </div>
            <div>
              <dt>Market</dt>
              <dd>{meta.market}</dd>
            </div>
            <div>
              <dt>What we built</dt>
              <dd>{meta.scope}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {domainOf(project.liveUrl, project.status)} <ArrowUpRightIcon size={13} />
                  </a>
                ) : (
                  project.status
                )}
              </dd>
            </div>
          </dl>
        </div>
      </MotionSection>

      <MotionSection>
        <div className="wrap">
          <div className="pj-story">
            <div className="pj-story-head">
              <p className="eyebrow" data-rv>
                Overview
              </p>
              <h2 className="fill">The project, in plain terms.</h2>
            </div>
            <div className="prose" data-rv>
              <p className="pj-lead">{project.longDescription}</p>
              {project.valueStatement && <blockquote>{project.valueStatement}</blockquote>}
            </div>
          </div>
        </div>
      </MotionSection>

      {story.length > 0 && (
        <MotionSection className="in-mist">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  How it came together
                </p>
                <h2 className="fill">Problem first, then the build.</h2>
              </div>
              <p data-rv>
                Every project starts with how the business actually wins customers. The design
                follows from that, not the other way round.
              </p>
            </div>
            <div className="in-rows">
              {story.map((row, i) => (
                <div className="r" data-rv key={row.title}>
                  <span className="no">/ {`0${i + 1}`.slice(-2)}</span>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      )}

      <MotionSection>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Inside the build
              </p>
              <h2 className="fill">What the finished product does.</h2>
            </div>
            <div className="in-tags" data-rv>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <ul className="in-checks pj-features" data-rv>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          {project.servicesHighlighted && project.servicesHighlighted.length > 0 && (
            <div className="pj-panel" data-rv>
              <h3>Services the site sells</h3>
              <div className="in-tags">
                {project.servicesHighlighted.map((service) => (
                  <span key={service}>{service}</span>
                ))}
              </div>
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div className="pj-panel" data-rv>
              <h3>Gallery</h3>
              <div className="pj-gallery">
                {project.gallery.map((imgSrc, i) => (
                  <figure key={imgSrc}>
                    <Image
                      src={imgSrc}
                      alt={`${project.title} screenshot ${i + 1}`}
                      width={900}
                      height={560}
                      sizes="(max-width: 860px) 100vw, 620px"
                      quality={80}
                      loading="lazy"
                    />
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </MotionSection>

      <MotionSection className="in-mist">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Keep exploring
              </p>
              <h2 className="fill">More work like this.</h2>
            </div>
            <Link className="btn btn-line" data-rv href="/projects/">
              All projects <Chip />
            </Link>
          </div>
          <div className="in-grid c3">
            {moreProjects.map((other) => (
              <Link className="in-card" data-rv href={`/projects/${other.slug}/`} key={other.slug}>
                <h3>{other.title}</h3>
                <p>{other.shortDescription}</p>
                <span className="more">
                  View case study <ArrowUpRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="pj-next-sec">
        <div className="wrap">
          <Link className="pj-next" data-rv href={`/projects/${nextProject.slug}/`}>
            <div className="pj-next-in">
              <p className="eyebrow">Next project</p>
              <h2>{nextProject.title}</h2>
              <p className="pj-next-cat">{nextProject.category}</p>
              <p className="pj-next-desc">{nextProject.shortDescription}</p>
              <span className="pj-next-link">
                Explore the next project{" "}
                <span className="gchip">
                  <ArrowUpRightIcon />
                </span>
              </span>
            </div>
            <div className="pj-next-ph">
              <Image
                src={nextProject.thumbnail}
                alt={nextProject.altText}
                width={1000}
                height={700}
                sizes="(max-width: 920px) 100vw, 660px"
                quality={80}
                loading="lazy"
              />
            </div>
          </Link>
        </div>
      </MotionSection>

      <ContactCta />
    </div>
  );
}
