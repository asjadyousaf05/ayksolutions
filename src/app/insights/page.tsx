/**
 * Insights listing, in the approved homepage theme.
 *
 * Editorial rather than a card wall: the newest guide runs large with its
 * cover, the rest follow in the homepage's .post cards, and the titles
 * still being written sit in a quiet list at the bottom instead of
 * pretending to be articles. Covers are matched by slug exactly as the
 * homepage Insights section matches them, so a post looks the same
 * wherever a visitor meets it. Everything reads from src/data/posts.ts,
 * so publishing a guide is still just adding one object there.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactCta } from "@/components/home/Sections";
import { ArrowUpRightIcon, Chip, MotionSection } from "@/components/home/motion-lower";
import { posts, type Post } from "@/data/posts";
import "../inner.css";
import "./insights.css";

export const metadata: Metadata = {
  title: "Web Design Insights for Small Businesses | Novalix",
  description:
    "Practical guides on website design, SEO, ecommerce and online presence for small businesses in Belgium, Saudi Arabia, Europe and Australia.",
  alternates: {
    canonical: "https://www.novalix.tech/insights/",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Web Design Insights for Small Businesses | Novalix",
    description:
      "Practical guides on website design, SEO and online presence for small businesses.",
    url: "https://www.novalix.tech/insights/",
  },
};

const upcomingArticles = [
  {
    category: "E-commerce",
    title: "Shopify vs. Custom Ecommerce: What's Right for Your Business?",
    description:
      "A practical comparison of Shopify and custom-built online stores — comparing cost, flexibility, maintenance and long-term value.",
    readTime: "8 min read",
    comingSoon: true,
  },
  {
    category: "Web Apps",
    title: "When Does a Small Business Need a Web Application?",
    description:
      "How to decide if your business needs a website, a web application, or both — with clear examples and realistic cost ranges.",
    readTime: "8 min read",
    comingSoon: true,
  },
  {
    category: "Saudi Arabia",
    title: "Building an Arabic and English Website for the Saudi Market",
    description:
      "A practical guide to bilingual website design for businesses serving the Saudi Arabia market — covering RTL, Arabic SEO and user experience.",
    readTime: "9 min read",
    comingSoon: true,
  },
];

const topics = [
  "Website Design",
  "SEO",
  "E-commerce",
  "Web Applications",
  "Belgium",
  "Saudi Arabia",
  "Australia",
  "Business Automation",
];

/**
 * The same slug-to-cover map the homepage uses (Sections.tsx), plus the
 * same office-photo fallback. Kept in sync by hand, because the homepage
 * doesn't export it and a wrong-subject cover is worse than a neutral one.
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

function PostMeta({ post }: { post: Post }) {
  return (
    <p className="ix-meta">
      <span className="ix-cat">{post.category}</span>
      <i aria-hidden="true" />
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <i aria-hidden="true" />
      <span>{post.readTime}</span>
    </p>
  );
}

export default function InsightsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  const featuredCover = featured ? (COVERS[featured.slug] ?? FALLBACK_COVER) : FALLBACK_COVER;

  return (
    <div className="nvx inner">
      <MotionSection className="in-hero on-dark">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <p className="eyebrow" data-rv>
            Novalix Insights
          </p>
          <h1 id="insights-h1" data-rv>
            Web design insights <span className="dim">for small businesses.</span>
          </h1>
          <div className="rule" aria-hidden="true" />
          <div className="row">
            <p data-rv>
              Practical guides on web design, SEO and ecommerce for small business owners.{" "}
              <b>What we tell our own clients, written down</b> — no jargon, no filler, and no
              numbers we can&apos;t stand behind.
            </p>
            <div className="in-ctas" data-rv>
              <Link className="btn btn-red" href="/contact/">
                Ask us a question <Chip />
              </Link>
            </div>
          </div>
          <div className="ix-topics" data-rv>
            <div className="in-tags" aria-label="Content topics">
              {topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      {featured && (
        <MotionSection id="latest">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  Latest article
                </p>
                <h2 className="fill">Start with the newest guide.</h2>
              </div>
              <p data-rv>
                New practical guides for small business owners, published regularly and written
                around the questions clients actually ask us.
              </p>
            </div>
            <Link className="ix-featured" data-rv="scale" href={`/insights/${featured.slug}/`}>
              <div className="ix-cover">
                <Image
                  src={featuredCover.src}
                  alt={featuredCover.alt}
                  width={1100}
                  height={733}
                  sizes="(max-width: 920px) 100vw, 760px"
                  priority
                />
                <span className="ix-latest">Newest</span>
              </div>
              <div className="ix-bd">
                <PostMeta post={featured} />
                <h2>{featured.title}</h2>
                <p className="ix-desc">{featured.description}</p>
                <span className="ix-read">
                  Read the article{" "}
                  <span className="arr">
                    <ArrowUpRightIcon />
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </MotionSection>
      )}

      {rest.length > 0 && (
        <MotionSection className="ix-tight-top" id="articles">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow" data-rv>
                  All articles
                </p>
                <h2 className="fill" id="articles-heading">
                  More guides worth your time.
                </h2>
              </div>
              <p data-rv>
                Each one answers a single question properly, so you can read the guide that matches
                the decision in front of you and skip the rest.
              </p>
            </div>
            <div className="ix-grid">
              {rest.map((post, i) => {
                const cover = COVERS[post.slug] ?? FALLBACK_COVER;
                return (
                  <Link
                    className="post"
                    data-rv
                    style={delay((i % 3) * 80)}
                    href={`/insights/${post.slug}/`}
                    key={post.slug}
                  >
                    <div className="cover">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        width={1100}
                        height={733}
                        sizes="(max-width: 920px) 100vw, 460px"
                        loading="lazy"
                      />
                      <span className="cat">{post.category}</span>
                    </div>
                    <div className="bd">
                      <h3>{post.title}</h3>
                      <p>{post.description}</p>
                      <div className="foot">
                        <span>
                          <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
                          {post.readTime.toUpperCase()}
                        </span>
                        <span className="arr">
                          <ArrowUpRightIcon size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
              <div className="ix-ask" data-rv style={delay(160)}>
                <p className="eyebrow">Not covered yet?</p>
                <h3>Ask us the question directly.</h3>
                <p>
                  Tell us about your business and we&apos;ll point you to the articles and services
                  that fit your next step — or just answer you plainly.
                </p>
                <Link className="btn btn-red" href="/contact/">
                  Contact us <Chip />
                </Link>
              </div>
            </div>
          </div>
        </MotionSection>
      )}

      <MotionSection className="in-mist" id="coming-next">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-rv>
                Coming next
              </p>
              <h2 className="fill">Guides we&apos;re writing now.</h2>
            </div>
            <p data-rv>
              These aren&apos;t published yet, so there&apos;s nothing to click. If one of them is
              the decision you&apos;re facing today, ask us and we&apos;ll talk it through.
            </p>
          </div>
          <div className="ix-upcoming">
            {upcomingArticles.map((article) => (
              <article className="r" data-rv key={article.title}>
                <div>
                  <p className="ix-meta">
                    <span className="ix-cat">{article.category}</span>
                    <i aria-hidden="true" />
                    <span>{article.readTime}</span>
                  </p>
                  <h3>{article.title}</h3>
                </div>
                <p className="ix-desc">{article.description}</p>
                {article.comingSoon && <span className="ix-soon">Coming soon</span>}
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <ContactCta />
    </div>
  );
}
