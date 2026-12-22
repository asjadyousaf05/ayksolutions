"use client";

/**
 * Motion for the lower half of the homepage (work → CTA), ported from
 * preview/novalix-software-house-v7.html lines 1272-1315.
 *
 * The preview CSS hides `.rv` / `.rv-scale` until `.in` lands, so this file
 * never renders those classes on the server. Sections mark elements with
 * `data-rv` (or `data-rv="scale"`) instead, and the effect below adds the
 * preview class only once it knows an IntersectionObserver will run. If JS
 * is off, blocked, or the visitor prefers reduced motion, everything simply
 * stays visible. Heading fill works the same way: `.fill` holds plain,
 * fully readable text until the effect splits it into `.w` spans.
 *
 * The upper half has its own motion file; the parent can dedupe the two
 * later, since both speak the same class names.
 */

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";

/** Words the preview paints red when they land near the end of a heading. */
const RED_WORDS = /customers|compounding|ship\.|own\.|job\.|down\.|call\.|else\.|work\./;

export function useLowerMotion(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    /* ---- reveals, once ---- */
    if (!reduced && "IntersectionObserver" in window) {
      // Anything already on screen stays exactly as painted, same rule as
      // Reveal in motion.tsx. This effect runs after hydration, so hiding
      // hero text here meant visitors watched it vanish, then fade back in
      // over most of a second (seen live on Projects and Insights).
      const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-rv]")).filter(
        (el) =>
          !el.classList.contains("rv") &&
          !el.classList.contains("rv-scale") &&
          el.getBoundingClientRect().top >= window.innerHeight * 0.94,
      );
      for (const el of targets) {
        // Hide without animating: the transition on .rv would otherwise
        // fade already-painted content out before the observer fires.
        el.style.transition = "none";
        el.classList.add(el.dataset.rv === "scale" ? "rv-scale" : "rv");
        void el.offsetHeight;
        el.style.transition = "";
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      for (const el of targets) io.observe(el);
      cleanups.push(() => io.disconnect());
    }

    /* ---- process steps light up as they pass the middle ---- */
    const steps = root.querySelectorAll("[data-step]");
    if (steps.length && "IntersectionObserver" in window) {
      const sio = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) entry.target.classList.toggle("lit", entry.isIntersecting);
        },
        { rootMargin: "-38% 0px -48% 0px" },
      );
      steps.forEach((step) => sio.observe(step));
      cleanups.push(() => sio.disconnect());
    }

    /* ---- two-tone word fill on H2s, driven by scroll position ---- */
    const fills: Array<{ el: HTMLElement; words: HTMLElement[] }> = [];
    root.querySelectorAll<HTMLElement>(".fill").forEach((heading) => {
      if (!heading.querySelector(".w")) {
        const words = (heading.textContent ?? "").trim().split(/\s+/).filter(Boolean);
        heading.textContent = "";
        words.forEach((word, i) => {
          if (i) heading.appendChild(document.createTextNode(" "));
          const span = document.createElement("span");
          span.className = RED_WORDS.test(word) && i > words.length - 3 ? "w red" : "w";
          span.textContent = word;
          heading.appendChild(span);
        });
      }
      fills.push({ el: heading, words: Array.from(heading.querySelectorAll<HTMLElement>(".w")) });
    });

    if (fills.length) {
      // Cached document offsets + last-lit counts: this paint runs on scroll
      // frames, and per-heading getBoundingClientRect there forced layout
      // every frame whether the heading was on screen or not.
      const docTops = fills.map((fill) => fill.el.getBoundingClientRect().top + window.scrollY);
      const lastLit = fills.map(() => -1);
      const paint = () => {
        const vh = window.innerHeight;
        fills.forEach((fill, index) => {
          const top = docTops[index] - window.scrollY;
          if (!reduced && (top > vh || top < -vh)) return;
          const progress = Math.max(0, Math.min(1, (vh * 0.92 - top) / (vh * 0.42)));
          const lit = reduced ? fill.words.length : Math.round(progress * fill.words.length);
          if (lit === lastLit[index]) return;
          lastLit[index] = lit;
          fill.words.forEach((word, i) => word.classList.toggle("lit", i < lit));
        });
      };
      let frame: number | null = null;
      const onScroll = () => {
        if (frame === null) {
          frame = window.requestAnimationFrame(() => {
            frame = null;
            paint();
          });
        }
      };
      paint();
      if (!reduced) {
        const onResize = () => {
          fills.forEach((fill, index) => {
            docTops[index] = fill.el.getBoundingClientRect().top + window.scrollY;
            lastLit[index] = -1;
          });
          onScroll();
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        cleanups.push(() => {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onResize);
          if (frame !== null) window.cancelAnimationFrame(frame);
        });
      }
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [ref]);
}

interface MotionSectionProps {
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * A <section> that runs the motion above over its own subtree. Children stay
 * server-rendered when the parent is a server component, which is what keeps
 * the blog bodies in Insights out of the client bundle.
 */
export function MotionSection({ id, className, style, children }: MotionSectionProps) {
  const ref = useRef<HTMLElement>(null);
  useLowerMotion(ref);
  return (
    <section id={id} className={className} style={style} ref={ref}>
      {children}
    </section>
  );
}

/** The preview's diagonal arrow, used inside .chip / .gchip / .arr circles. */
export function ArrowUpRightIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 12L12 4M5.5 4H12v6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Chip() {
  return (
    <span className="chip">
      <ArrowUpRightIcon />
    </span>
  );
}
