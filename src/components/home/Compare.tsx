/**
 * "Why businesses switch" — the joined old/new comparison, v7 lines 769–804.
 *
 * A server component: it holds no state, and the only motion it needs comes
 * from `Reveal` and `FillHeading`, which are client components themselves.
 * Keeping the copy on the server means it ships as HTML rather than as strings
 * inside a JS bundle.
 *
 * The claims stay qualitative, exactly as v7 wrote them. No percentages, no
 * rankings promised, nothing a reader couldn't check against their own site.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { FillHeading, Reveal } from "./motion";

interface Point {
  title: string;
  body: string;
}

const WHERE_YOU_ARE: Point[] = [
  {
    title: "Visitors leave before they call",
    body: "Slow pages, tiny text on phones, no clear next step.",
  },
  {
    title: "Google doesn't know what you do",
    body: "One page for every service means you rank for none of them.",
  },
  {
    title: "Orders and stock live in notebooks",
    body: "Every count is a guess, and every mistake costs a customer.",
  },
  {
    title: "You pay for ads to stand still",
    body: "Traffic stops the day the budget does.",
  },
];

const WITH_NOVALIX: Point[] = [
  {
    title: "A fast site built around one action",
    body: "Call, WhatsApp or quotation form — reachable from every screen.",
  },
  {
    title: "A page for every service and suburb",
    body: "Plus regular blogs, so Google keeps finding new reasons to show you.",
  },
  {
    title: "POS and inventory that agree with each other",
    body: "Sales, stock and reports in one place, even when the internet drops.",
  },
  {
    title: "Enquiries you don't rent",
    body: "Search traffic keeps arriving without an ad bill attached.",
  },
];

function Points({ points, icon }: { points: Point[]; icon: "x" | "check" }) {
  return (
    <ul>
      {points.map((point) => (
        <li key={point.title}>
          <span className="ic">
            {icon === "x" ? (
              <X size={13} strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <Check size={14} strokeWidth={2.6} aria-hidden="true" />
            )}
          </span>
          <div>
            <b>{point.title}</b>
            <span>{point.body}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Compare() {
  return (
    <section className="compare">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Reveal as="p" className="eyebrow">
              Why businesses switch
            </Reveal>
            <FillHeading text="An old website doesn't sit still. It quietly sends your customers somewhere else." />
          </div>
          <Reveal as="p">
            Most owners we meet aren&apos;t losing on price or quality. They&apos;re losing in the
            first five seconds, before anyone reads a word.
          </Reveal>
        </div>

        <Reveal className="cmp-photo" variant="scale">
          {/*
            `fill` rather than width/height: .cmp-photo owns the box through
            aspect-ratio (21/6.4, then 16/9 under 920px) and the stylesheet
            crops with object-fit. The source is 2048×1152, so sizes caps the
            download at the 1328px the wrap can actually show.
          */}
          <Image
            src="/home/hero-screens.jpg"
            alt="Website design and code on screens in a dark studio"
            fill
            sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 1180px) calc(100vw - 72px), 1328px"
          />
          <p>The first five seconds decide whether they call you — or your competitor.</p>
        </Reveal>

        <Reveal className="cmp-grid" variant="scale">
          <div className="cmp old">
            <p className="tag">Where you are now</p>
            <h3>Manual work, and a site Google can&apos;t read</h3>
            <Points points={WHERE_YOU_ARE} icon="x" />
          </div>
          <div className="cmp new">
            <p className="tag">With Novalix</p>
            <h3>One system that earns enquiries while you work</h3>
            <Points points={WITH_NOVALIX} icon="check" />
            <Link className="btn btn-red" href="/contact">
              See what yours could look like{" "}
              <span className="chip">
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
