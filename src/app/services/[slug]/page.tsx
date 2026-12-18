/**
 * Service detail page, restyled to the approved homepage theme.
 *
 * Nothing about the page's contract changed: the same six routes, the same
 * metadata and canonicals, and the same Service / Breadcrumb / FAQPage
 * graph. All of the content is still here too — the plain-terms intro,
 * problems, outcomes, deliverables, delivery process, who it fits, every
 * FAQ from both data files, and the related links. What changed is the
 * presentation, plus the handful of unverified claims itemised below.
 *
 * The hero keeps the animated device for each service, now framed as a
 * product shot on the dark hero. The professional photo isn't in the hero
 * with it, because a device and a photograph competing for the same
 * column helps neither; the photo leads the intro section instead, where
 * it has room to be a real picture.
 *
 * Claims: services.ts predates the honest-numbers rule, and a few strings
 * in it promise things nobody measured. The override maps below replace
 * exactly those strings where they're rendered, rather than editing the
 * data file from here or filtering copy with regexes. The badges and
 * tooltips ("+99.8%", "3.4x", "10x", "Malware proof") were only ever read
 * by the old listing cards, so they simply don't render anywhere now.
 * Metadata still reads the data file untouched, which means the custom
 * websites meta description keeps its "no security vulnerabilities" line
 * until someone decides to clean the data itself.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Check, Clock, Plus, ShieldCheck } from "lucide-react";
import { ArrowUpRightIcon, Chip, MotionSection } from "@/components/home/motion-lower";
import { ContactCta } from "@/components/home/Sections";
import { ServiceHeroVisual, servicePhotos } from "@/components/ServiceHeroVisual";
import { serviceContent } from "@/data/serviceContent";
import { services } from "@/data/services";
import "../../inner.css";
import "../services.css";

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

/* ------------------------------------------------------------------ */
/* Honest replacements for unverified claims in services.ts            */
/* ------------------------------------------------------------------ */

/**
 * Hero subheads, only where the original promised too much: custom
 * websites claimed "no security vulnerabilities", web apps leaned on
 * "enterprise-ready", and inventory promised to "eliminate" stockouts.
 * The other three subheads render exactly as written.
 */
const HERO_SUBHEAD: Record<string, string> = {
  "custom-websites":
    "We design and build custom websites using Next.js, React and TypeScript. No slow page builders and no pile of plugins to maintain — just clean, maintainable code, with every page built to turn visitors into enquiries.",
  "web-apps":
    "We design and engineer SaaS platforms, internal admin dashboards, client portals and real-time business web applications using React, Node.js and Supabase / PostgreSQL.",
  inventory:
    "Cut stockouts, manual spreadsheets and fulfilment errors. We build custom inventory management platforms featuring real-time SKU tracking, barcode scanning, multi-warehouse sync, and automated supplier reordering.",
};

/**
 * Deliverables, keyed by their title in services.ts. "Sub-Second Page
 * Performance" went on to ensure "95+ Google Lighthouse scores" and "zero
 * cumulative layout shifts", so both the title and the description now
 * describe the work and the testing instead of the score. The support
 * entry said "guaranteed response times" without an SLA anywhere on the
 * site to back it; agreed response times are what a care plan actually
 * contains. The other thirty-four deliverables render as written.
 */
const DELIVERABLE_COPY: Record<string, { title?: string; description: string }> = {
  "Sub-Second Page Performance": {
    title: "Performance Built In, Then Tested",
    description:
      "Static generation, compressed images and lean code, with speed and Core Web Vitals checked on the real pages before launch — not promised in the abstract.",
  },
  "SLA Support & Continuous Maintenance": {
    description:
      "Agreed response times, uptime monitoring alerts, routine security updates, and feature enhancement roadmaps.",
  },
};

/** Process outputs. One entry promised a Lighthouse score as a deliverable. */
const PROCESS_OUTPUT: Record<string, string> = {
  "Lighthouse 95+ QA report": "Speed, SEO & QA report",
};

/**
 * FAQ answers, keyed by question. The speed answer "guaranteed" fast
 * loading on all devices; the other fix is a plain typo ("Absoloutely").
 * These feed both the rendered FAQ and the FAQPage schema, because schema
 * that disagrees with the page is worse than either version alone.
 */
const FAQ_ANSWERS: Record<string, string> = {
  "Will my website be fast on mobile devices?":
    "Yes. Every website we build is engineered mobile-first, with lightweight code, compressed images and modern web frameworks, and we test the real pages for speed before launch rather than assuming.",
  "Can I update text and images myself later?":
    "Absolutely. We can integrate a headless CMS or clear content files so your team can easily update content without touching source code.",
};

export function generateStaticParams() {
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    return {
      title: "Service Not Found | Novalix",
    };
  }

  return {
    title: `${service.title} — Professional Engineering & Delivery | Novalix`,
    description: service.heroSubhead,
    alternates: { canonical: `https://www.novalix.tech/services/${slug}/` },
    openGraph: {
      images: ["/opengraph-image"],
      title: `${service.title} — Novalix`,
      description: service.short,
      url: `https://www.novalix.tech/services/${slug}/`,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const index = services.indexOf(service);
  const content = serviceContent[slug];
  const photo = servicePhotos[slug];
  const contactHref = `/contact/?service=${encodeURIComponent(service.title)}`;
  const faqs = [...service.faqs, ...(content?.extraFaqs ?? [])].map((faq) => ({
    q: faq.q,
    a: FAQ_ANSWERS[faq.q] ?? faq.a,
  }));
  const canonicalUrl = `https://www.novalix.tech/services/${slug}/`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: service.title,
        description: service.description,
        url: canonicalUrl,
        provider: { "@id": "https://www.novalix.tech/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.novalix.tech/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://www.novalix.tech/services/",
          },
          { "@type": "ListItem", position: 3, name: service.title, item: canonicalUrl },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${canonicalUrl}#faq`,
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="nvx inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ---------- hero ---------- */}
      <header className="in-hero srv-dhero">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <Link href="/services/">Services</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="srv-dhero-grid">
            <div>
              <p className="eyebrow">
                Software service · {String(index + 1).padStart(2, "0")} of{" "}
                {String(services.length).padStart(2, "0")}
              </p>
              <h1>{service.heroHeadline}</h1>
              <p className="srv-sub">{HERO_SUBHEAD[slug] ?? service.heroSubhead}</p>
              <div className="srv-signals">
                <span>
                  <Clock size={16} aria-hidden="true" />
                  Timeline: {service.timeline}
                </span>
                <span>
                  <ShieldCheck size={16} aria-hidden="true" />
                  Post-launch support included
                </span>
              </div>
              <div className="in-ctas">
                <Link className="btn btn-red" href={contactHref}>
                  Scope a project <Chip />
                </Link>
                <Link className="btn btn-ghost" href="/pricing/">
                  View pricing plans <Chip />
                </Link>
              </div>
            </div>

            {/* The service's animated device, framed on the dark hero. */}
            <div className="srv-device">
              <ServiceHeroVisual slug={service.slug} title={service.title} />
              <p className="srv-device-cap" aria-hidden="true">
                Live illustration · Hover to pause
              </p>
            </div>
          </div>

          <div className="srv-tech">
            <span className="k">Engineered with</span>
            <div className="pills">
              {service.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ---------- plain-terms intro, with the service photo ---------- */}
      {content ? (
        <MotionSection className="srv-sec">
          <div className="wrap">
            <div className="srv-intro">
              <div>
                <p className="eyebrow" data-rv>
                  In plain terms
                </p>
                <h2 className="fill">{content.introHeading}</h2>
                {content.intro.map((paragraph) => (
                  <p className="body" data-rv key={paragraph.slice(0, 40)}>
                    {paragraph}
                  </p>
                ))}
              </div>
              {photo ? (
                <div className="srv-photo" data-rv="scale">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1000}
                    height={1250}
                    sizes="(max-width: 860px) 100vw, 560px"
                    loading="lazy"
                  />
                  <span className="cap">{photo.caption}</span>
                </div>
              ) : null}
            </div>
          </div>
        </MotionSection>
      ) : null}

      {/* ---------- problems it solves ---------- */}
      {content ? (
        <MotionSection className="in-mist srv-sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  Problems this solves
                </p>
                <h2 className="fill">If any of this sounds familiar, it&apos;s fixable.</h2>
              </div>
              <p data-rv>
                These are the situations clients describe on the first call, in their words rather
                than ours.
              </p>
            </div>
            <div className="in-grid c2">
              {content.problems.map((item, i) => (
                <div className="in-card" data-rv style={delay((i % 2) * 70)} key={item.title}>
                  <span className="no">/ {String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      ) : null}

      {/* ---------- what the client gains ---------- */}
      {content ? (
        <MotionSection className="in-dark on-dark srv-sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  What your business gains
                </p>
                <h2 className="fill">The difference it makes day to day</h2>
              </div>
              <p data-rv>
                Not features on a spec sheet — what actually changes for your customers and your
                team once this is live.
              </p>
            </div>
            <div className="in-grid c2">
              {content.outcomes.map((item, i) => (
                <div className="in-card" data-rv style={delay((i % 2) * 70)} key={item.title}>
                  <span className="srv-check-dot" aria-hidden="true">
                    <Check size={17} strokeWidth={2.6} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      ) : null}

      {/* ---------- deliverables ---------- */}
      <MotionSection className="srv-sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Deliverables &amp; capabilities
              </p>
              <h2 className="fill">What you get with {service.title}</h2>
            </div>
            <p data-rv>
              Every deliverable is defined before development starts, so the scope you approve is
              the scope you receive.
            </p>
          </div>
          <div className="in-grid c3">
            {service.deliverables.map((item, i) => {
              const copy = DELIVERABLE_COPY[item.title];
              return (
                <div className="in-card" data-rv style={delay((i % 3) * 70)} key={item.title}>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{copy?.title ?? item.title}</h3>
                  <p>{copy?.description ?? item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* ---------- delivery process ---------- */}
      <MotionSection className="in-mist srv-sec">
        <div className="wrap">
          <div className="proc-grid">
            <div className="proc-left">
              <p className="eyebrow" data-rv>
                Delivery methodology
              </p>
              <h2 className="fill">How we deliver, stage by stage.</h2>
              <p data-rv>
                Calm, predictable execution with clear milestones and weekly feedback loops. Most
                projects here run {service.timeline.toLowerCase()}, and you see working software
                long before the end.
              </p>
              <Link className="btn btn-line" data-rv href={contactHref}>
                Start with stage one <Chip />
              </Link>
            </div>
            <div>
              {service.processSteps.map((step, i) => (
                <div className="step" data-rv data-step style={delay(i * 60)} key={step.phase}>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <span className="out">
                      <i aria-hidden="true" />
                      Output: {PROCESS_OUTPUT[step.output] ?? step.output}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      {/* ---------- who it fits ---------- */}
      {content ? (
        <MotionSection className="srv-sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  Who it fits
                </p>
                <h2 className="fill">A good fit if this sounds like you</h2>
              </div>
              <p data-rv>
                Not sure? Tell us how your business works today and we will say honestly whether
                this service is the right spend, or whether something simpler would do.
              </p>
            </div>
            <div className="in-grid c3">
              {content.fits.map((item, i) => (
                <div className="in-card" data-rv style={delay(i * 70)} key={item.title}>
                  <span className="no">/ {String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      ) : null}

      {/* ---------- FAQs ---------- */}
      <MotionSection className="in-mist srv-sec">
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left srv-faq-side">
              <p className="eyebrow" data-rv>
                Frequently asked questions
              </p>
              <h2 className="fill">Questions about {service.title}</h2>
              <p data-rv>
                Something else on your mind? Discuss your goals with a senior developer and leave
                the first call with a clear scope, an estimated timeline and what to build first.
              </p>
              <Link className="btn btn-dark" data-rv href={contactHref}>
                Scope your project <Chip />
              </Link>
            </div>
            <div className="faq">
              {faqs.map((faq) => (
                <details className="q" key={faq.q}>
                  <summary>
                    <span>{faq.q}</span>
                    <span className="plus" aria-hidden="true">
                      <Plus size={17} strokeWidth={2} />
                    </span>
                  </summary>
                  <div className="a">
                    <div>
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      {/* ---------- related reading ---------- */}
      {content ? (
        <MotionSection className="srv-sec srv-related">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  Keep exploring
                </p>
                <h2 className="fill">Related reading and next steps</h2>
              </div>
              <Link className="btn btn-line" data-rv href="/services/">
                All services <Chip />
              </Link>
            </div>
            <div className="in-grid c4">
              {content.related.map((item, i) => (
                <Link
                  className="in-card"
                  data-rv
                  style={delay(i * 70)}
                  href={item.href}
                  key={item.href}
                >
                  <h3>{item.label}</h3>
                  <p>{item.body}</p>
                  <span className="more">
                    Read more <ArrowUpRightIcon size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </MotionSection>
      ) : null}

      <ContactCta />
    </div>
  );
}
