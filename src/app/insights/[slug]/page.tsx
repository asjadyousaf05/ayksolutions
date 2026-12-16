import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getPost, posts, type PostBlock } from "@/data/posts";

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

/** Renders [label](/path/) links inside paragraph text. */
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <Link
        key={i}
        href={match[2]}
        className="font-semibold text-primary underline-offset-4 hover:underline"
      >
        {match[1]}
      </Link>
    );
  });
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "heading") {
    return (
      <h2 className="mt-12 font-display text-2xl font-semibold leading-snug text-foreground">
        {block.text}
      </h2>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="mt-5 list-disc space-y-2.5 pl-6 text-base leading-8 text-muted-foreground marker:text-primary">
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  }
  return (
    <p className="mt-5 text-base leading-8 text-muted-foreground">{renderInline(block.text)}</p>
  );
}

export default async function InsightPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const url = `https://www.novalix.tech/insights/${post.slug}/`;
  const otherPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="professional-shell" aria-labelledby="post-h1">
        <div className="absolute inset-0 brand-grid animate-grid-drift opacity-45 [mask-image:linear-gradient(180deg,black,transparent_82%)]" />
        <div className="relative mx-auto max-w-3xl px-6 pt-24 pb-10 md:pt-32">
          <Reveal>
            <Link
              href="/insights/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              <ArrowLeft size={15} aria-hidden="true" /> All Insights
            </Link>
            <div className="mt-6">
              <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                {post.category}
              </span>
            </div>
            <h1
              id="post-h1"
              className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground md:text-4xl"
            >
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">{post.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <time dateTime={post.date}>
                {new Date(`${post.date}T00:00:00`).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" /> {post.readTime}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <article className="border-t border-border/60 bg-background py-14">
        <div className="mx-auto max-w-3xl px-6">
          {post.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          <div className="mt-14 rounded-[1.5rem] border border-border bg-card p-7 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Want a website that brings enquiries, not just visits?
            </h2>
            <p className="mt-3 text-base leading-8 text-muted-foreground">
              Novalix builds clear, fast websites for small businesses, with the next step obvious
              on every page. Tell us about your business and we will reply with honest next steps.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:bg-[#b8040b]"
              >
                Talk to Novalix <ArrowRight size={15} />
              </Link>
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3 text-sm font-bold text-foreground transition hover:border-primary/40"
              >
                See our services
              </Link>
            </div>
          </div>

          {otherPosts.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                More from Insights
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/insights/${other.slug}/`}
                    className="group rounded-[1.5rem] border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary/30"
                  >
                    <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                      {other.category}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                      {other.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {other.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
