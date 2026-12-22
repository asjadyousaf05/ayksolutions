"use client";

/**
 * Shared scroll motion for the homepage sections, ported from the script in
 * `preview/novalix-software-house-v7.html` (reveals ~1270, word fill ~1277).
 * The visual half lives in the `.nvx`-scoped stylesheet under the preview's own
 * class names (`.rv`, `.rv-scale`, `.in`, `.fill .w`, `.lit`, `.red`), so this
 * file only ever toggles classes and the `--d` stagger variable.
 *
 * Two rules the preview could ignore but production can't:
 *
 * 1. Nothing is hidden in the server markup. `.rv` starts at `opacity: 0`, so
 *    shipping it in the HTML would leave the whole page blank whenever JS
 *    fails, is blocked, or hasn't hydrated yet — and that's the copy Google
 *    reads. `Reveal` adds the class after mount, and only to elements that are
 *    still below the fold. Anything already on screen is left alone rather
 *    than hidden and faded back in, because the reader has already seen it.
 *    The cost is the hero's staggered entrance on first load; the poster-to-
 *    video crossfade still carries that moment. Restoring the entrance safely
 *    needs a pre-paint inline script in the layout plus CSS gated on it, which
 *    neither of those files' owners has agreed to yet.
 * 2. `prefers-reduced-motion` means no animation at all, not a faster one. The
 *    stylesheet already neutralises `.rv` and `.fill .w` under that query;
 *    these components also skip the observers and the word split, so the DOM
 *    a reduced-motion reader gets is plain, unsplit, fully visible markup.
 *
 * API:
 *   <Reveal>…</Reveal>                       div.rv
 *   <Reveal as="p" className="eyebrow">…     p.eyebrow.rv
 *   <Reveal delay={80}>…                     --d: 80ms (the preview's stagger)
 *   <Reveal variant="scale" className="cmp-grid">…   div.cmp-grid.rv-scale
 *   <FillHeading text="Six services. …" />  h2.fill, words light up on scroll
 *   usePrefersReducedMotion()               for sections with their own motion
 */

import {
  createElement,
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/** The preview's observer settings: 12% visible, 6% trimmed off the bottom. */
const REVEAL_THRESHOLD = 0.12;
const REVEAL_ROOT_MARGIN = "0px 0px -6% 0px";

/**
 * `useLayoutEffect` warns during server rendering, and these components do
 * render on the server. The work here genuinely has to happen before the
 * browser paints the hydrated tree (that's what keeps below-the-fold content
 * from flashing), so fall back to `useEffect` only where there's no window.
 */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Live `prefers-reduced-motion` value. Starts false so the first client render
 * matches the server, then corrects itself in a layout effect before paint.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useIsoLayoutEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export interface RevealProps {
  children?: ReactNode;
  /** Element to render. Keep the semantics the preview used (`p`, `h1`, …). */
  as?: "div" | "p" | "span" | "h1" | "h2" | "h3" | "section" | "article" | "li" | "a";
  /** Preview classes for this element, without `rv` — that's added for you. */
  className?: string;
  /** `rise` is `.rv`, `scale` is `.rv-scale` (photos, grids, the CTA card). */
  variant?: "rise" | "scale";
  /** Stagger in ms, written as the `--d` variable the stylesheet reads. */
  delay?: number;
  id?: string;
  style?: CSSProperties;
  /** Only meaningful with `as="a"` (the preview's insight cards reveal as links). */
  href?: string;
}

export function Reveal({
  children,
  as = "div",
  className,
  variant = "rise",
  delay,
  id,
  style,
  href,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"plain" | "armed" | "in">("plain");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined") return;

    // Already on screen (or scrolled past on a restored scroll position): the
    // reader has seen this content, so it stays exactly as it is.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;

    setPhase("armed");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("in");
            io.disconnect();
          }
        }
      },
      { threshold: REVEAL_THRESHOLD, rootMargin: REVEAL_ROOT_MARGIN },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const revealClass = variant === "scale" ? "rv-scale" : "rv";
  const classes = [
    className,
    phase === "plain" ? undefined : revealClass,
    phase === "in" ? "in" : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return createElement(
    as,
    {
      ref,
      id,
      href,
      className: classes || undefined,
      style: delay ? { ...style, "--d": `${delay}ms` } : style,
    },
    children,
  );
}

/**
 * Words the preview paints red when they land near the end of a heading
 * (`i > words.length - 3`). Kept as the preview wrote it, including the
 * trailing punctuation in each alternative, so the lower sections get the same
 * treatment as the ones here. Headings whose last words don't match — "…less
 * manual work." does, "…before you commit to the build." doesn't — simply fill
 * in ink, which is what v7 shows.
 */
const RED_WORD = /customers|compounding|ship\.|own\.|job\.|down\.|call\.|else\.|work\./;

export interface FillHeadingProps {
  /** Plain text only: the effect splits on whitespace, so markup can't survive it. */
  text: string;
  as?: "h2" | "h3";
  className?: string;
  id?: string;
}

/**
 * Two-tone H2 whose words fill from pale grey to ink as the heading travels up
 * the viewport, the last ones landing red. The scroll maths are the preview's:
 * progress runs 0→1 while the heading's top moves from 92% to 50% of the
 * viewport height.
 *
 * The server renders one plain text node. Splitting happens after mount, so
 * no-JS and reduced-motion readers get a normal heading instead of pale
 * fragments, and `aria-label` keeps the accessible name whole once the spans
 * do appear.
 */
export function FillHeading({ text, as = "h2", className, id }: FillHeadingProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [split, setSplit] = useState(false);
  const words = text.trim().split(/\s+/);

  useIsoLayoutEffect(() => {
    if (!reduced) setSplit(true);
  }, [reduced]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !split) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    if (spans.length === 0) return;

    let frame = 0;
    // Document offset cached once (refreshed on resize): paint runs on scroll
    // frames, and a getBoundingClientRect there forces layout every frame
    // for every heading on the page, on-screen or not.
    let docTop = el.getBoundingClientRect().top + window.scrollY;
    let lastLit = -1;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = docTop - window.scrollY;
      if (top > vh || top < -vh) return; // nowhere near the viewport
      const progress = Math.max(0, Math.min(1, (vh * 0.92 - top) / (vh * 0.42)));
      const lit = Math.round(progress * spans.length);
      if (lit === lastLit) return;
      lastLit = lit;
      spans.forEach((span, i) => span.classList.toggle("lit", i < lit));
    };
    const onResize = () => {
      docTop = el.getBoundingClientRect().top + window.scrollY;
      lastLit = -1;
      queue();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", onResize);
    };
  }, [split, text]);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      id={id}
      className={className ? `fill ${className}` : "fill"}
      aria-label={split ? text : undefined}
    >
      {split
        ? words.map((word, i) => (
            <Fragment key={`${i}-${word}`}>
              <span
                aria-hidden="true"
                className={RED_WORD.test(word) && i > words.length - 3 ? "w red" : "w"}
              >
                {word}
              </span>
              {i < words.length - 1 ? " " : null}
            </Fragment>
          ))
        : text}
    </Tag>
  );
}
