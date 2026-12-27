/**
 * Article template, in the approved homepage theme.
 *
 * A light editorial hero (crumbs, mono date/read-time/category, title,
 * standfirst, cover), then the guide itself in .prose at a 760px measure
 * and 18.5px, an author-and-CTA card, and the other guides in homepage
 * .post cards. The body rendering is exactly what it was: the same block
 * types, the same [label](/path/) inline-link parsing, only without the
 * Tailwind classes, because .prose owns that styling now. Post content,
 * metadata and the Article/BreadcrumbList JSON-LD are untouched.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ContactCta } from "@/components/home/Sections";
import { ArrowUpRightIcon, Chip, MotionSection } from "@/components/home/motion-lower";
import { getPost, posts, type PostBlock } from "@/data/posts";
import "../../inner.css";
import "../insights.css";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return { title: "Article Not Found | Novalix Insights" };
  }

  const url = `https://www.novalix.tech/insights/${post.slug}/`;
  return {
    title: `${post.title} | Novalix Insights`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      images: ["/opengraph-image"],
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
    },
  };
}

/**
 * The same slug-to-cover map the homepage and the Insights listing use,
 * plus the same office-photo fallback, so an article opens with the
 * picture its card promised.
 */
const COVERS: Record<string, { src: string; alt: string }> = {
  "how-much-does-a-small-business-website-cost-in-belgium": {
    src: "/home/insight-cost.jpg",
    alt: "A small business owner planning a website in a cafe",
  },
  "how-to-get-your-belgian-business-found-on-google": {
    src: "/home/insight-google.jpg",
    alt: "A customer finding a local business on their phone at dusk",
  },
  "five-signs-your-website-is-costing-you-customers": {
    src: "/home/insight-customers.jpg",
    alt: "A customer waiting on a slow website",
  },
};
const FALLBACK_COVER = { src: "/home/office-interior.jpg", alt: "A modern software office" };

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "2026-12-18" → "18 DEC 2026", parsed by hand so a timezone can't shift the day. */
function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day || month < 1 || month > 12) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

const delay = (ms: number): CSSProperties | undefined =>
  ms ? ({ "--d": `${ms}ms` } as CSSProperties) : undefined;

/** Renders [label](/path/) links inside paragraph text. */
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <Link key={i} href={match[2]}>
        {match[1]}
      </Link>
    );
  });
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "heading") {
    return <h2>{block.text}</h2>;
  }
  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  }
  return <p>{renderInline(block.text)}</p>;
}

export default async function InsightPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const url = `https://www.novalix.tech/insights/${post.slug}/`;
  const cover = COVERS[post.slug] ?? FALLBACK_COVER;
  const otherPosts = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        url,
        author: { "@id": "https://www.novalix.tech/#organization" },
        publisher: { "@id": "https://www.novalix.tech/#organization" },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.novalix.tech/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: "https://www.novalix.tech/insights/",
          },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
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

      <MotionSection className="in-hero light ix-article-hero">
        <div className="wrap">
          <div className="ix-col">
            <nav className="crumbs" aria-label="Breadcrumb" data-rv>
              <Link href="/">Home</Link>
              <span className="sep" aria-hidden="true">
                /
              </span>
              <Link href="/insights/">Insights</Link>
              <span className="sep" aria-hidden="true">
                /
              </span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <p className="ix-meta" data-rv>
              <span className="ix-cat">{post.category}</span>
              <i aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <i aria-hidden="true" />
              <span>{post.readTime}</span>
            </p>
            <h1 id="post-h1" data-rv>
              {post.title}
            </h1>
            <p className="ix-standfirst" data-rv>
              {post.description}
            </p>
            <div className="ix-cover-wide" data-rv="scale">
              <Image
                src={cover.src}
                alt={cover.alt}
                width={1100}
                height={733}
                sizes="(max-width: 920px) 100vw, 1020px"
                priority
              />
            </div>
          </div>
        </div>
      </MotionSection>

      {/* No reveal animation on the body: a guide someone came to read
          shouldn't fade in under them. */}
      <section className="ix-body">
        <div className="wrap">
          <article className="prose">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </article>

          <aside className="ix-end">
            <div className="ix-byline">
              <span className="ix-mark" aria-hidden="true">
                N
              </span>
              <div>
                <b>Written by Novalix</b>
                <span>
                  The team behind Dine3D and the client websites in our{" "}
                  <Link
                    href="/projects/"
                    style={{ textDecoration: "underline", textUnderlineOffset: 3 }}
                  >
                    projects
                  </Link>
                  . We publish what we tell our own clients.
                </span>
              </div>
            </div>
            <h2>Want a website that brings enquiries, not just visits?</h2>
            <p className="ix-end-p">
              Novalix builds clear, fast websites for small businesses, with the next step obvious
              on every page. Tell us about your business and we will reply with honest next steps.
            </p>
            <div className="in-ctas">
              <Link className="btn btn-red" href="/contact/">
                Talk to Novalix <Chip />
              </Link>
              <Link className="btn btn-ghost" href="/services/">
                See our services <Chip />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {otherPosts.length > 0 && (
        <MotionSection className="in-mist" id="more">
          <div className="wrap">
            <div className="ix-col">
              <div className="sec-head">
                <div>
                  <p className="eyebrow" data-rv>
                    Keep reading
                  </p>
                  <h2 className="fill">More from Insights.</h2>
                </div>
                <Link className="btn btn-line" data-rv href="/insights/">
                  All articles <Chip />
                </Link>
              </div>
              <div className="ix-related-grid">
                {otherPosts.map((other, i) => {
                  const otherCover = COVERS[other.slug] ?? FALLBACK_COVER;
                  return (
                    <Link
                      className="post"
                      data-rv
                      style={delay(i * 80)}
                      href={`/insights/${other.slug}/`}
                      key={other.slug}
                    >
                      <div className="cover">
                        <Image
                          src={otherCover.src}
                          alt={otherCover.alt}
                          width={1100}
                          height={733}
                          sizes="(max-width: 920px) 100vw, 500px"
                          loading="lazy"
                        />
                        <span className="cat">{other.category}</span>
                      </div>
                      <div className="bd">
                        <h3>{other.title}</h3>
                        <p>{other.description}</p>
                        <div className="foot">
                          <span>
                            <time dateTime={other.date}>{formatDate(other.date)}</time> ·{" "}
                            {other.readTime.toUpperCase()}
                          </span>
                          <span className="arr">
                            <ArrowUpRightIcon size={14} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </MotionSection>
      )}

      <ContactCta />
    </div>
  );
}
