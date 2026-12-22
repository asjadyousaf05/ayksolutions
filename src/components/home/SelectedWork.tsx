"use client";

/**
 * Selected work: a pinned, horizontally travelling row of glass cards.
 * Ported from preview/novalix-software-house-v7.html (section ~878-1040,
 * script ~1370-1454, including the v6 fix that brought the cards down to
 * 490px). The CSS owns every dimension; this file only drives transforms.
 *
 * How the pin works, in one paragraph: on desktop the effect stretches the
 * section to viewport height + horizontal overflow, and the sticky
 * `.work-pin` inside holds still while the visitor scrolls through that
 * extra height. Scroll position maps 1:1 onto the track's X, smoothed with
 * an eased lerp in a rAF loop that stops as soon as it settles. Nothing
 * intercepts the wheel, so there's no scroll trap to escape from — the page
 * simply carries on when the track runs out. At 1024px and below — phones and
 * tablets in either orientation, where a pinned track fights the
 * touchscreen — or with reduced motion, the section gets `.native` and
 * the viewport becomes an ordinary swipeable snap scroller.
 *
 * Projects come from src/data/caseStudies.ts by slug (title, live URL and
 * the /projects/<slug>/ route, which exists for every entry there). The
 * card copy, colours and code-built screens are the approved preview's.
 * Climate Care isn't in the list and isn't in the data file either.
 */

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { projectsData } from "@/data/caseStudies";
import { ArrowUpRightIcon, Chip, useLowerMotion } from "./motion-lower";

/* ------------------------------------------------------------------ */
/* Code-built project screens, exactly as the preview draws them.      */
/* They're decorative — the card body says everything they show — so   */
/* the shot wrapper is aria-hidden and the h6s never reach a reader.   */
/* ------------------------------------------------------------------ */

function TamkeenScreen({ domain }: { domain: string }) {
  return (
    <div className="shot">
      <div className="bar">
        <i />
        <i />
        <i />
        <em>{domain}</em>
      </div>
      <div className="site">
        <div className="snav">
          <b style={{ color: "#0C2342" }}>
            Tamkeen<span style={{ color: "#C89B4A" }}> Zone</span>
          </b>
          <span className="l">
            <span>Services</span>
            <span>About</span>
            <span>FAQ</span>
          </span>
          <span className="b" style={{ background: "#0C2342" }}>
            Consultation
          </span>
        </div>
        <div className="shero">
          <p className="seyebrow" style={{ color: "#B8862E" }}>
            Business setup · Saudi Arabia
          </p>
          <h6 style={{ color: "#0C2342" }}>
            Start and run your company in Saudi Arabia, without the guesswork
          </h6>
          <p className="ssub" style={{ color: "#5B6572" }}>
            Commercial registration, recruitment, visas and HR support — explained clearly, in one
            place.
          </p>
          <div className="sbtns">
            <span style={{ background: "#C89B4A", color: "#14100A" }}>Request a consultation</span>
            <span style={{ border: "1px solid #DCE1E8", color: "#0C2342" }}>WhatsApp</span>
          </div>
        </div>
        <div className="scards">
          <div className="scard" style={{ background: "#F2F6FB" }}>
            <b style={{ color: "#0C2342" }}>Company registration</b>
            <p style={{ color: "#5B6572" }}>Licences and commercial records</p>
          </div>
          <div className="scard" style={{ background: "#F2F6FB" }}>
            <b style={{ color: "#0C2342" }}>Recruitment &amp; visas</b>
            <p style={{ color: "#5B6572" }}>Manpower and visa endorsement</p>
          </div>
          <div className="scard" style={{ background: "#F2F6FB" }}>
            <b style={{ color: "#0C2342" }}>HR consultancy</b>
            <p style={{ color: "#5B6572" }}>Policies, payroll and compliance</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dine3dScreen({ domain }: { domain: string }) {
  const card: CSSProperties = {
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(255,255,255,.09)",
  };
  return (
    <div className="shot" style={{ background: "#0E1116" }}>
      <div
        className="bar"
        style={{ background: "#12151B", borderBottomColor: "rgba(255,255,255,.08)" }}
      >
        <i style={{ background: "#2C323C" }} />
        <i style={{ background: "#2C323C" }} />
        <i style={{ background: "#2C323C" }} />
        <em style={{ color: "#8A94A3" }}>{domain}</em>
      </div>
      <div className="site" style={{ color: "#fff" }}>
        <div className="snav">
          <b>Dine3D</b>
          <span className="l" style={{ color: "#9AA4B2" }}>
            <span>POS</span>
            <span>Kitchen</span>
            <span>Inventory</span>
          </span>
          <span className="b" style={{ background: "var(--red)" }}>
            Book a demo
          </span>
        </div>
        <div className="shero">
          <p className="seyebrow" style={{ color: "#FF6A61" }}>
            Our own product · Restaurant OS
          </p>
          <h6>One system for the till, the kitchen and the stockroom</h6>
          <p className="ssub" style={{ color: "#9AA4B2" }}>
            QR ordering, 3D menus and an offline-capable POS that keeps taking orders when the
            internet doesn&apos;t.
          </p>
        </div>
        <div className="scards">
          <div className="scard" style={card}>
            <b>Kitchen display</b>
            <p style={{ color: "#9AA4B2" }}>Tickets, timers, no shouting</p>
          </div>
          <div className="scard" style={card}>
            <b>3D QR menu</b>
            <p style={{ color: "#9AA4B2" }}>Guests see the dish before ordering</p>
          </div>
          <div className="scard" style={card}>
            <b>Food cost</b>
            <p style={{ color: "#9AA4B2" }}>Recipe-linked stock and reports</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolMixoScreen({ domain }: { domain: string }) {
  const tools = [
    { name: "Background Remover", sub: "Transparent PNG or WebP", bg: "#E4F0FE" },
    { name: "Merge PDF", sub: "Combine files in seconds", bg: "#EDE7FF" },
    { name: "Image Compressor", sub: "Under 100 KB, your call", bg: "#E2F5EF" },
  ];
  return (
    <div className="shot" style={{ background: "#F2F7FC" }}>
      <div className="bar">
        <i />
        <i />
        <i />
        <em>{domain}</em>
      </div>
      <div className="site">
        <div className="snav">
          <b style={{ color: "#075DCC" }}>
            Tool<span style={{ color: "#0B8A6E" }}>Mixo</span>
          </b>
          <span className="l">
            <span>All tools</span>
            <span>Finance</span>
            <span>Guides</span>
          </span>
          <span className="b" style={{ background: "#075DCC" }}>
            Find a tool
          </span>
        </div>
        <div className="shero">
          <p className="seyebrow" style={{ color: "#0B7A63" }}>
            Free to use · No account needed
          </p>
          <h6 style={{ color: "#0B2A52" }}>Useful tools. Less effort.</h6>
          <p className="ssub" style={{ color: "#526273" }}>
            109 PDF, image and everyday tools in eight languages — open one, finish the job, done.
          </p>
        </div>
        <div className="scards">
          {tools.map((tool) => (
            <div className="scard" key={tool.name} style={{ background: tool.bg }}>
              <b style={{ color: "#0B2A52" }}>{tool.name}</b>
              <p style={{ color: "#526273" }}>{tool.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RoyalEssenceScreen({ domain }: { domain: string }) {
  const bottles = [
    {
      name: "Oud Royale",
      notes: "Saffron · rose · oud",
      bg: "linear-gradient(155deg,#3B1D4E,#C89B4A)",
    },
    {
      name: "Amber Noire",
      notes: "Amber · vanilla · musk",
      bg: "linear-gradient(155deg,#7A2E3E,#E0A38C)",
    },
    {
      name: "Vetiver Mist",
      notes: "Bergamot · vetiver",
      bg: "linear-gradient(155deg,#14402E,#8FBF9F)",
    },
  ];
  return (
    <div className="shot" style={{ background: "#FBF8F4" }}>
      <div className="bar">
        <i />
        <i />
        <i />
        <em>{domain}</em>
      </div>
      <div className="site">
        <div className="snav">
          <b style={{ color: "#2A1230", letterSpacing: ".06em" }}>ROYAL ESSENCE</b>
          <span className="l">
            <span>Perfumes</span>
            <span>Oils</span>
            <span>Gift sets</span>
          </span>
          <span className="b" style={{ background: "#2A1230" }}>
            Cart · 2
          </span>
        </div>
        <div className="shero" style={{ textAlign: "center", paddingBottom: 22 }}>
          <p className="seyebrow" style={{ color: "#B8862E" }}>
            Artisan fragrance · Pakistan
          </p>
          <h6 style={{ color: "#2A1230", marginLeft: "auto", marginRight: "auto", fontSize: 32 }}>
            Fragrance you can almost smell through the screen
          </h6>
          <p className="ssub" style={{ color: "#6B5B72", marginLeft: "auto", marginRight: "auto" }}>
            Top, heart and base notes on every product, so buyers choose with confidence.
          </p>
        </div>
        <div className="scards">
          {bottles.map((bottle) => (
            <div
              className="scard"
              key={bottle.name}
              style={{ background: "#fff", border: "1px solid #EDE4F0" }}
            >
              <div
                style={{ height: 74, borderRadius: 9, background: bottle.bg, marginBottom: 12 }}
              />
              <b style={{ color: "#2A1230" }}>{bottle.name}</b>
              <p style={{ color: "#6B5B72" }}>{bottle.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EbnAlArabScreen({ domain }: { domain: string }) {
  return (
    <div className="shot">
      <div className="bar">
        <i />
        <i />
        <i />
        <em>{domain}</em>
      </div>
      <div className="site">
        <div className="snav">
          <b style={{ color: "#211607" }}>EBN AL ARAB</b>
          <span className="l">
            <span>Porta cabins</span>
            <span>Fabrication</span>
            <span>Projects</span>
          </span>
          <span className="b" style={{ background: "#E07B12" }}>
            Get a quotation
          </span>
        </div>
        <div className="shero">
          <p className="seyebrow" style={{ color: "#C26A0E" }}>
            Modular buildings · Saudi Arabia
          </p>
          <h6 style={{ color: "#211607" }}>
            Porta cabins and modular buildings, built for Saudi sites
          </h6>
          <p className="ssub" style={{ color: "#6B5F4C" }}>
            Offices, accommodation and security cabins — specifications, gallery and a quotation
            form contractors can finish in a minute.
          </p>
          <div className="sbtns">
            <span style={{ background: "#211607", color: "#fff" }}>Request a quotation</span>
            <span style={{ border: "1px solid #E2D8C6", color: "#211607" }}>View cabins</span>
          </div>
        </div>
        <div className="scards">
          <div className="scard" style={{ background: "#F7F1E6" }}>
            <b style={{ color: "#211607" }}>Office cabins</b>
            <p style={{ color: "#6B5F4C" }}>Insulated, wired, ready to site</p>
          </div>
          <div className="scard" style={{ background: "#F7F1E6" }}>
            <b style={{ color: "#211607" }}>Accommodation</b>
            <p style={{ color: "#6B5F4C" }}>Staff units and sanitary blocks</p>
          </div>
          <div className="scard" style={{ background: "#F7F1E6" }}>
            <b style={{ color: "#211607" }}>Steel fabrication</b>
            <p style={{ color: "#6B5F4C" }}>Custom layouts and welding</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card presentation from the approved preview, keyed to real data.    */
/* ------------------------------------------------------------------ */

interface CardPresentation {
  slug: string;
  pill: string;
  category: string;
  outcome: string;
  tags: string[];
  glow: string;
  accent: string;
  visual: string;
  screen: (domain: string) => ReactNode;
}

const CARDS: CardPresentation[] = [
  {
    slug: "tamkeen-zone",
    pill: "Business setup · Riyadh",
    category: "Corporate website · Saudi Arabia",
    outcome:
      "Complex registration, recruitment and HR services, turned into clear pages with one obvious next step.",
    tags: ["Corporate website", "SEO structure", "WhatsApp enquiries", "Arabic-ready"],
    glow: "rgba(52,116,199,.55)",
    accent: "#7FB0E8",
    visual: "linear-gradient(155deg,#2A63A8,#0C2342 72%)",
    screen: (domain) => <TamkeenScreen domain={domain} />,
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
    screen: (domain) => <Dine3dScreen domain={domain} />,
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
    screen: (domain) => <ToolMixoScreen domain={domain} />,
  },
  {
    slug: "royal-essence",
    pill: "E-commerce · Pakistan",
    category: "Shopify storefront · Luxury fragrance",
    outcome:
      "Selling perfume nobody can smell — scent-note breakdowns, gift sets and a checkout that doesn’t lose people.",
    tags: ["Shopify", "Scent profiles", "Gift sets", "Mobile checkout"],
    glow: "rgba(154,84,199,.52)",
    accent: "#CFA6EC",
    visual: "linear-gradient(155deg,#6E3A8A,#21102F 74%)",
    screen: (domain) => <RoyalEssenceScreen domain={domain} />,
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
    screen: (domain) => <EbnAlArabScreen domain={domain} />,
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

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const currentRef = useRef<HTMLElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  // The arrows live in JSX, but everything they need (measurements, the
  // active card) lives in the effect. This ref is the bridge.
  const stepRef = useRef<(direction: 1 | -1) => void>(() => undefined);

  useLowerMotion(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    const currentEl = currentRef.current;
    const prev = prevRef.current;
    const next = nextRef.current;
    if (!section || !viewport || !track || !bar || !currentEl || !prev || !next) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".gcard"));
    const shots = cards.map((card) => card.querySelector<HTMLElement>(".gcard-shot"));
    const orbs = Array.from(section.querySelectorAll<HTMLElement>(".work-orb"));
    // Card centres at paint position 0, measured in measure(). paint() runs
    // every animation frame while scrolling; reading getBoundingClientRect
    // per card there, right after writing transforms, forced a synchronous
    // layout per frame — a real cause of the scroll lag Asjad reported.
    let cardCentres: number[] = [];
    let sectionStart = 0;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let native = false;
    let max = 0;
    let target = 0;
    let current = 0;
    let active = 0;
    let raf: number | null = null;
    let resizeTimer: number | undefined;
    let dragTimer: number | undefined;

    const clamp = (value: number, low: number, high: number) =>
      Math.max(low, Math.min(high, value));
    // Cached in measure() (which reruns on load, fonts.ready and resize, so
    // content above the section settling is still accounted for) instead of
    // a layout read on every scroll frame.
    const startY = () => sectionStart;

    const readTarget = () => {
      target = native ? viewport.scrollLeft : clamp(window.scrollY - startY(), 0, max);
    };

    const paint = (x: number) => {
      if (!native) track.style.transform = `translate3d(${-x}px,0,0)`;
      const progress = max ? x / max : 0;
      bar.style.transform = `scaleX(${clamp(progress, 0, 1)})`;
      orbs.forEach((orb, i) => {
        orb.style.transform =
          `translate3d(${-x * (0.05 + i * 0.035)}px,` +
          `${Math.sin(progress * Math.PI) * (i - 1) * 22}px,0)`;
      });
      // Desktop cards travel toward a point left of centre; a swiped card
      // is "current" when it's nearest the middle of the screen.
      const centre = window.innerWidth * (native ? 0.5 : 0.38);
      let best = Number.POSITIVE_INFINITY;
      cards.forEach((card, i) => {
        const cardCentre = (cardCentres[i] ?? centre) - x;
        const distance = (cardCentre - centre) / window.innerWidth;
        if (Math.abs(cardCentre - centre) < best) {
          best = Math.abs(cardCentre - centre);
          active = i;
        }
        if (!native) {
          const away = clamp(Math.abs(distance), 0, 1);
          card.style.transform = `scale(${1 - away * 0.04}) translateY(${away * 10}px)`;
          card.style.opacity = String(1 - away * 0.18);
          const shot = shots[i];
          if (shot) shot.style.transform = `translate3d(${clamp(distance, -1, 1) * -22}px,0,0)`;
        }
      });
      // The counter counts projects, so the closing CTA card keeps the last number.
      currentEl.textContent = `0${clamp(active + 1, 1, CARDS.length)}`.slice(-2);
      prev.disabled = x <= 4;
      next.disabled = x >= max - 4;
    };

    const measure = () => {
      native = reducedQuery.matches || window.innerWidth <= 1024;
      sectionStart = section.getBoundingClientRect().top + window.scrollY;
      section.classList.add("js");
      section.classList.toggle("native", native);
      if (native) {
        section.style.height = "";
        track.style.transform = "";
        cards.forEach((card) => {
          card.style.transform = "";
          card.style.opacity = "";
          const shot = card.querySelector<HTMLElement>(".gcard-shot");
          if (shot) shot.style.transform = "";
        });
        max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        cardCentres = cards.map((card) => {
          const rect = card.getBoundingClientRect();
          return rect.left + rect.width / 2 + viewport.scrollLeft;
        });
        paint(viewport.scrollLeft);
        return;
      }
      max = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${window.innerHeight + max}px`;
      // Measure centres with the track at rest, then paint() subtracts x.
      track.style.transform = "";
      cards.forEach((card) => {
        card.style.transform = "";
      });
      cardCentres = cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
      readTarget();
      current = target;
      paint(current);
    };

    const loop = () => {
      raf = null;
      readTarget();
      current += (target - current) * 0.085;
      if (Math.abs(target - current) < 0.08) current = target;
      paint(current);
      if (current !== target) raf = window.requestAnimationFrame(loop);
    };
    const kick = () => {
      if (raf !== null || native) return;
      // Only animate while the section is anywhere near the viewport;
      // scrolling the rest of the page shouldn't run this loop at all.
      const y = window.scrollY;
      if (y < sectionStart - window.innerHeight || y > sectionStart + max + window.innerHeight)
        return;
      raf = window.requestAnimationFrame(loop);
    };

    const cardX = (index: number) => {
      const card = cards[clamp(index, 0, cards.length - 1)];
      // The first card stays aligned to the page gutter; the rest move
      // toward the centre of the screen.
      if (index <= 0) return 0;
      if (native) {
        // Match the CSS snap position (snap-align: start + scroll padding),
        // otherwise mandatory snapping would pull the arrows' target away.
        const pad = Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0;
        return clamp(card.offsetLeft - pad, 0, max);
      }
      return clamp(card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2, 0, max);
    };
    const go = (index: number) => {
      const x = cardX(index);
      if (native) {
        viewport.scrollTo({ left: x, behavior: reducedQuery.matches ? "auto" : "smooth" });
      } else {
        window.scrollTo({ top: startY() + x, behavior: "smooth" });
      }
    };
    stepRef.current = (direction) => go(active + direction);

    /* Dragging the glass track on desktop simply moves the page scroll, so
       the pin, the progress bar and the scrollbar can never disagree. */
    let dragging = false;
    let dragX = 0;
    let dragScroll = 0;
    let moved = false;
    const onPointerDown = (event: PointerEvent) => {
      if (native || event.button !== 0) return;
      dragging = true;
      moved = false;
      dragX = event.clientX;
      dragScroll = window.scrollY;
      viewport.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - dragX;
      if (Math.abs(dx) > 5) {
        moved = true;
        viewport.classList.add("dragging"); // CSS kills link clicks mid-drag
      }
      if (moved) {
        const start = startY();
        window.scrollTo(0, clamp(dragScroll - dx, start, start + max));
      }
    };
    const endDrag = () => {
      dragging = false;
      // Keep .dragging a beat longer so the click after pointerup lands on
      // nothing, rather than opening whichever card the drag ended over.
      dragTimer = window.setTimeout(() => viewport.classList.remove("dragging"), 60);
    };
    let viewportFrame: number | null = null;
    const onViewportScroll = () => {
      if (!native || viewportFrame !== null) return;
      viewportFrame = window.requestAnimationFrame(() => {
        viewportFrame = null;
        paint(viewport.scrollLeft);
      });
    };
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 120);
    };
    const onReducedChange = () => measure();

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener("scroll", onViewportScroll, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", measure);
    reducedQuery.addEventListener("change", onReducedChange);
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) measure();
    });
    measure();

    return () => {
      alive = false;
      if (raf !== null) window.cancelAnimationFrame(raf);
      if (viewportFrame !== null) window.cancelAnimationFrame(viewportFrame);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(dragTimer);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", endDrag);
      viewport.removeEventListener("pointercancel", endDrag);
      viewport.removeEventListener("scroll", onViewportScroll);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", measure);
      reducedQuery.removeEventListener("change", onReducedChange);
      section.style.height = "";
      section.classList.remove("native");
      track.style.transform = "";
    };
  }, []);

  const projects = CARDS.flatMap((card) => {
    const project = projectsData.find((entry) => entry.slug === card.slug);
    return project ? [{ card, project }] : [];
  });

  return (
    <section id="work" className="work on-dark" ref={sectionRef}>
      <div className="work-pin">
        <div className="work-bg" aria-hidden="true">
          <span className="work-orb orb-a" />
          <span className="work-orb orb-b" />
          <span className="work-orb orb-c" />
          <span className="work-gridlines" />
        </div>
        <div className="wrap work-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="fill">Real businesses, live websites, and products of our own.</h2>
          </div>
          <div className="work-head-side">
            <p>
              No stock screenshots and no borrowed logos. Everything here is live, and you can open
              it yourself.
            </p>
            <p className="work-hint">
              <span className="work-hint-line" />
              Scroll to explore
            </p>
          </div>
        </div>
        <div
          className="work-viewport"
          ref={viewportRef}
          role="region"
          aria-label="Selected projects"
          tabIndex={0}
        >
          <div className="work-track" ref={trackRef}>
            {projects.map(({ card, project }, i) => (
              <article
                className="gcard"
                key={project.slug}
                style={{ "--glow": card.glow, "--accent": card.accent } as CSSProperties}
              >
                <span className="gcard-glow" aria-hidden="true" />
                <div className="gcard-visual" style={{ background: card.visual }}>
                  <span className="gcard-pill">{card.pill}</span>
                  <div className="gcard-shot" aria-hidden="true">
                    {card.screen(domainOf(project.liveUrl, project.slug))}
                  </div>
                </div>
                <div className="gcard-body">
                  <p className="gcard-cat">
                    <span>{`0${i + 1}`.slice(-2)}</span>
                    {card.category}
                  </p>
                  <h3>{project.title}</h3>
                  <p className="gcard-out">{card.outcome}</p>
                  <div className="gcard-foot">
                    <div className="gcard-tags">
                      {card.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {/* The preview pointed this at the live site; a real case
                        study page exists for every slug, so the label now
                        tells the truth. The live URL is linked from there. */}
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
                  </div>
                </div>
              </article>
            ))}
            <article className="gcard gcard-cta">
              <span className="gcard-glow" aria-hidden="true" />
              <div className="gcta-in">
                <p className="gcard-cat">
                  <span>{`0${projects.length + 1}`.slice(-2)}</span>Next project
                </p>
                <h3>
                  Your project could be <em>next.</em>
                </h3>
                <p>
                  We’ll design a free concept for your homepage first, so you judge the work before
                  you spend anything.
                </p>
                <Link className="btn btn-red" href="/contact/">
                  Request my free concept <Chip />
                </Link>
                <p className="gcta-note">No obligation · Concept first, decision after</p>
              </div>
            </article>
          </div>
        </div>
        <div className="wrap work-controls">
          <p className="work-counter">
            <b ref={currentRef}>01</b>
            <span>/ {`0${projects.length}`.slice(-2)}</span>
          </p>
          <div className="work-progress" aria-hidden="true">
            <i ref={barRef} />
          </div>
          <div className="work-arrows">
            <button
              type="button"
              ref={prevRef}
              aria-label="Previous project"
              onClick={() => stepRef.current(-1)}
            >
              <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M13 8H3M7 3.5L2.5 8 7 12.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              ref={nextRef}
              aria-label="Next project"
              onClick={() => stepRef.current(1)}
            >
              <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 3.5L13.5 8 9 12.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
