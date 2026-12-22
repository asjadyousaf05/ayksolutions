/**
 * Projects listing, in the approved homepage theme.
 *
 * Five projects carry the page — Tamkeen Zone, Dine3D, Tool Mixo, Royal
 * Essence and EBN AL ARAB, the same selection the homepage shows — in the homepage's
 * glass cards, resized for a static two-column grid and filled with the
 * real screenshots from src/data/caseStudies.ts instead of the homepage's
 * code-built screens. The rest of the archive follows in quieter cards, so
 * no case-study route loses its only internal link.
 *
 * The old client-side filter bar and details modal are gone on purpose:
 * with ten projects the filters hid more than they helped, and every
 * project already has a real /projects/<slug>/ page that search engines
 * and visitors can actually land on. The page is a server component now;
 * only the reveal wrapper ships JavaScript.
 */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactCta } from "@/components/home/Sections";
import { ArrowUpRightIcon, Chip, MotionSection } from "@/components/home/motion-lower";
import { projectsData, type Project } from "@/data/caseStudies";

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

/**
 * Presentation for the five featured cards, keyed to real data by slug.
 * Colours and outcome lines follow the approved homepage cards; the facts
 * (title, screenshot, live URL, status) always come from caseStudies.ts.
 * No metrics appear here, because we don't invent them.
 */
interface FeaturedPresentation {
  slug: string;
  pill: string;
  category: string;
  outcome: string;
  tags: string[];
  glow: string;
  accent: string;
  visual: string;
}

const FEATURED: FeaturedPresentation[] = [
  {
    slug: "tamkeen-zone",
    pill: "Business setup · Saudi Arabia",
    category: "Corporate website · Saudi Arabia",
    outcome:
      "Complex registration, recruitment and HR services, turned into clear pages with one obvious next step.",
    tags: ["Corporate website", "SEO structure", "WhatsApp enquiries", "Arabic-ready"],
    glow: "rgba(52,116,199,.55)",
    accent: "#7FB0E8",
    visual: "linear-gradient(155deg,#2A63A8,#0C2342 72%)",
  },
  {
    slug: "dine3d",
    pill: "Our own product",
    category: "SaaS product · Restaurants",
    outcome:
      "Our restaurant operating system — POS, kitchen screens, QR menus and inventory that agree with each other.",
    tags: ["Restaurant POS", "Kitchen display", "Cloud inventory", "Offline sync"],
    glow: "rgba(232,51,42,.50)",
    accent: "#FF8A82",
    visual: "linear-gradient(155deg,#5A211B,#1A0A08 74%)",
  },
  {
    slug: "toolmixo",
    pill: "Our own product",
    category: "Tools platform · Eight languages",
    outcome:
      "109 free PDF and image tools in eight languages — proof we can build fast pages at a thousand-URL scale.",
    tags: ["Next.js", "Multilingual SEO", "Image processing", "PDF tools"],
    glow: "rgba(11,138,110,.48)",
    accent: "#6FD3BE",
    visual: "linear-gradient(155deg,#0B5C7A,#06202E 74%)",
  },
  {
    slug: "royal-essence",
    pill: "E-commerce · Pakistan",
    category: "Shopify storefront · Luxury fragrance",
    outcome:
      "Selling perfume nobody can smell — scent-note breakdowns, gift sets and a checkout that doesn't lose people.",
    tags: ["Shopify", "Scent profiles", "Gift sets", "Mobile checkout"],
    glow: "rgba(154,84,199,.52)",
    accent: "#CFA6EC",
    visual: "linear-gradient(155deg,#6E3A8A,#21102F 74%)",
  },
  {
    slug: "ebn-al-arab",
    pill: "Modular buildings",
    category: "Industrial website · Saudi Arabia",
    outcome:
      "Contractors compare specifications and ask for a price, so the quotation form sits exactly where that decision happens.",
    tags: ["Industrial", "Quotation forms", "Project gallery", "WhatsApp leads"],
    glow: "rgba(224,123,18,.48)",
    accent: "#F0B46A",
    visual: "linear-gradient(155deg,#8A5C16,#251806 76%)",
  },
];

function domainOf(liveUrl: string | null | undefined, fallback: string): string {
  if (!liveUrl) return fallback;
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

function FeaturedCard({
  card,
  project,
  index,
}: {
  card: FeaturedPresentation;
  project: Project;
  index: number;
}) {
  return (
    <article
      className="gcard"
      data-rv
      style={
        {
          "--glow": card.glow,
          "--accent": card.accent,
          ...delay((index % 2) * 80),
        } as CSSProperties
      }
    >
      <span className="gcard-glow" aria-hidden="true" />
      <div className="gcard-visual" style={{ background: card.visual }}>
        <span className="gcard-pill">{card.pill}</span>
        <span className="pj-status">
          <i aria-hidden="true" />
          {project.status}
        </span>
        <div className="gcard-shot">
          <div className="shot">
            <div className="bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <em>{domainOf(project.liveUrl, project.slug)}</em>
            </div>
            <Image
              src={project.thumbnail}
              alt={project.altText}
              width={1200}
              height={750}
              sizes="(max-width: 920px) 100vw, 620px"
              quality={80}
              loading={index < 2 ? "eager" : "lazy"}
            />
          </div>
        </div>
      </div>
      <div className="gcard-body">
        <p className="gcard-cat">
          <span>{`0${index + 1}`.slice(-2)}</span>
          {card.category}
        </p>
        <h3>
          <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
        </h3>
        <p className="gcard-out">{card.outcome}</p>
        <div className="gcard-foot">
          <div className="gcard-tags">
            {card.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="pj-links">
            <Link
              className="gcard-link"
              href={`/projects/${project.slug}/`}
              aria-label={`View the ${project.title} case study`}
            >
              View case study{" "}
              <span className="gchip">
                <ArrowUpRightIcon />
              </span>
            </Link>
            {project.liveUrl && (
              <a
                className="pj-live"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {domainOf(project.liveUrl, "Live site")} <ArrowUpRightIcon size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const featured = FEATURED.flatMap((card) => {
    const project = projectsData.find((entry) => entry.slug === card.slug);
    return project ? [{ card, project }] : [];
  });
  const featuredSlugs = new Set(featured.map(({ project }) => project.slug));
  const archive = projectsData.filter((project) => !featuredSlugs.has(project.slug));

  return (
    <div className="nvx inner">
      <MotionSection className="in-hero on-dark">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <p className="eyebrow" data-rv>
            Selected work
          </p>
          <h1 data-rv>
            Projects built for real businesses, <span className="dim">live for you to open.</span>
          </h1>
          <div className="rule" aria-hidden="true" />
          <div className="row">
            <p data-rv>
              Explore Dine3D, Tool Mixo and NameRankly, the products we run ourselves, and the
              websites and stores we&apos;ve built for clients in Saudi Arabia and Pakistan.{" "}
              <b>No stock screenshots and no invented numbers</b> — where a site is live, its case
              study links straight to it.
            </p>
            <div className="in-ctas" data-rv>
              <Link className="btn btn-red" href="/contact/">
                Start a project <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/services/">
                See our services <Chip />
              </Link>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="pj-work on-dark" id="featured">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Featured projects
              </p>
              <h2 className="fill">The work we&apos;d show you first.</h2>
            </div>
            <p data-rv>
              A Saudi corporate platform, two products we run ourselves, a luxury storefront and an
              industrial quotation site. Different markets, same job: turn visitors into enquiries.
            </p>
          </div>
          <div className="pj-grid">
            {featured.map(({ card, project }, i) => (
              <FeaturedCard card={card} project={project} index={i} key={project.slug} />
            ))}
          </div>
        </div>
      </MotionSection>

      {archive.length > 0 && (
        <MotionSection className="pj-more" id="archive">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  More work
                </p>
                <h2 className="fill">Stores, marketplaces and platforms, too.</h2>
              </div>
              <p data-rv>
                The rest of the archive: ecommerce, a multi-vendor marketplace, modular
                construction, an AI interview platform and our US baby-name data product. Every card
                opens its full case study.
              </p>
            </div>
            <div className="in-grid c3">
              {archive.map((project, i) => (
                <Link
                  className="in-card"
                  data-rv
                  style={delay((i % 3) * 70)}
                  href={`/projects/${project.slug}/`}
                  key={project.slug}
                >
                  <div className="ph">
                    <Image
                      src={project.thumbnail}
                      alt={project.altText}
                      width={800}
                      height={500}
                      sizes="(max-width: 620px) 100vw, (max-width: 1080px) 50vw, 430px"
                      quality={80}
                      loading="lazy"
                    />
                    <span className="pj-status">
                      <i aria-hidden="true" />
                      {project.status}
                    </span>
                  </div>
                  <p className="pj-cat">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="pj-desc">{project.shortDescription}</p>
                  <span className="more">
                    View case study <ArrowUpRightIcon size={14} />
                  </span>
                </Link>
              ))}
              <div className="in-card pj-nextcard" data-rv style={delay(140)}>
                <p className="eyebrow">Next project</p>
                <h3>
                  Your project could be <em>next.</em>
                </h3>
                <p>
                  We&apos;ll design a free concept for your homepage first, so you judge the work
                  before you spend anything.
                </p>
                <Link className="btn btn-red" href="/contact/">
                  Request my free concept <Chip />
                </Link>
              </div>
            </div>
          </div>
        </MotionSection>
      )}

      <ContactCta />
    </div>
  );
}
