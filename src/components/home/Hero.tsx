"use client";

/**
 * Video hero, proof strip and technology marquee — v7 lines 735–768. The
 * marquee lives inside the hero section in the preview (it's the last block in
 * `.hero .wrap`, on the hero's near-black ground), so it stays here rather
 * than becoming a section of its own. This is also where the page's single
 * `<h1>` lives.
 *
 * Copy is v7's word for word. Dine3D appears once, as one of four names under
 * "Recent work", and Google / aws / Claude only under "Technologies we build
 * with" — no partner claims, no numbers.
 *
 * The poster is the LCP element. The video element carries its desktop
 * `src` and `poster` in the server markup so crawlers can discover the
 * video for indexing, but `preload="none"` means no video bytes download
 * until the effect below picks the one right file for the device (mobile
 * crop or WebM) and plays it. Reduced-motion / Save-Data / slow
 * connections never play it, so they never download it either.
 */

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "./motion";

/** The preview's breakpoint for the small video, and for the mobile layout. */
const MOBILE_QUERY = "(max-width: 920px)";

/**
 * `navigator.connection` isn't in TypeScript's DOM lib. Declared narrowly here
 * rather than cast to `any`, because `saveData` is the only field we read.
 */
interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const RECENT_WORK = [
  "Tamkeen Zone",
  "Dine3D",
  "Tool Mixo",
  "Royal Essence",
  "EBN AL ARAB",
] as const;

/** Name plus the preview's typographic treatment for it (`light` / `mono`). */
const TECHNOLOGIES: { name: string; className?: string }[] = [
  { name: "Next.js" },
  { name: "React", className: "light" },
  { name: "WordPress" },
  { name: "Shopify" },
  { name: "aws", className: "mono" },
  { name: "Google" },
  { name: "Claude", className: "light" },
  { name: "Cloudflare" },
  { name: "Vercel" },
  { name: "TypeScript", className: "mono" },
  { name: "Node.js" },
  { name: "PostgreSQL", className: "light" },
  { name: "Tailwind" },
  { name: "WooCommerce" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    // Reduced motion or Save-Data: the poster is the hero, and no video bytes
    // are ever requested.
    const connection = (navigator as Navigator & { connection?: NetworkInformationLike })
      .connection;
    // Poster-only on reduced motion, Save-Data, or a slow connection: a
    // decoding full-screen video is the heaviest thing on the page, and on
    // a mid-range phone it competes directly with scroll compositing.
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      connection?.saveData ||
      connection?.effectiveType === "2g" ||
      connection?.effectiveType === "slow-2g" ||
      connection?.effectiveType === "3g"
    ) {
      return;
    }

    const mobile = window.matchMedia(MOBILE_QUERY).matches;
    const base = mobile ? "/home/hero-video-mobile" : "/home/hero-video-desktop";
    const canWebm = video.canPlayType('video/webm; codecs="vp9"') !== "";
    video.src = `${base}${canWebm ? ".webm" : ".mp4"}`;

    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) {
        // Autoplay can still be refused (low power mode, for one). The poster
        // underneath is a finished hero, so a rejection isn't an error state.
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };

    // Fade the video in over the poster only once it can actually play, so
    // there's never a black rectangle where the poster was.
    const onCanPlay = () => {
      video.classList.add("on");
      sync();
    };
    video.addEventListener("canplay", onCanPlay);

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          onScreen = entries[0]?.isIntersecting ?? true;
          sync();
        },
        { threshold: 0.35 },
      );
      io.observe(section);
    }
    document.addEventListener("visibilitychange", sync);

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      document.removeEventListener("visibilitychange", sync);
      io?.disconnect();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero-media">
        {/*
          A <picture> rather than next/image, deliberately. The mobile poster
          is a different crop (540×720 following the team, against 1280×720), and a media query
          lets the browser pick one before it requests anything — the preview
          swapped `src` in JS, which downloads the desktop poster first.
          next/image can't switch source by viewport, and it would also run a
          19–32 KB decorative WebP through the optimiser for nothing.
        */}
        <picture>
          <source media={MOBILE_QUERY} srcSet="/home/hero-video-poster-mobile.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element -- art-directed poster, see above */}
          <img
            className="hero-poster"
            src="/home/hero-video-poster.webp"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        {/*
          src + poster in the markup (preload="none", so nothing downloads
          until the effect plays it): a video Google cannot see in the HTML
          does not get video-indexed, however good the VideoObject schema
          is. The effect still swaps in the mobile/WebM file before play,
          and the poster URL is the same file the <img> above already
          fetched, so it costs no extra request.
        */}
        <video
          ref={videoRef}
          src="/home/hero-video-desktop.mp4"
          poster="/home/hero-video-poster.webp"
          title="Inside the Novalix software house"
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
        />
        <div className="hero-shade" aria-hidden="true" />
      </div>

      <div className="wrap">
        <div className="hero-top">
          <Reveal as="p" className="eyebrow">
            Software house · Saudi Arabia — Belgium — Australia
          </Reveal>
          <Reveal as="h1" delay={80}>
            We build websites and software that bring you <span className="red">customers</span>,
            <br />
            <span className="dim">not just compliments.</span>
          </Reveal>
          <Reveal className="hero-rule" delay={160} />
          <div className="hero-row">
            <Reveal as="p" delay={200}>
              Novalix is a software house for businesses that live on enquiries and repeat orders.{" "}
              <b>Websites, online stores, POS, cloud inventory and custom software</b> — we design
              it, build it, write the pages Google needs, and stay after launch.
            </Reveal>
            <Reveal className="hero-ctas" delay={280}>
              <Link className="btn btn-red" href="/contact">
                Get a free concept{" "}
                <span className="chip">
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </span>
              </Link>
              {/*
                The preview points this at #work, and the work section keeps
                that id, so the down arrow still means what it says. Swapping
                in /projects would leave the page for a plainer version of
                what's already a few screens down.
              */}
              <a className="btn btn-ghost" href="#work">
                See our work{" "}
                <span className="chip">
                  <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="hero-proof" delay={360}>
          <div>
            <p className="cap">Recent work</p>
            <div className="names">
              {RECENT_WORK.map((name) =>
                name === "Dine3D" ? (
                  <span key={name}>
                    Dine3D<i>.</i>
                  </span>
                ) : (
                  <span key={name}>{name}</span>
                ),
              )}
            </div>
          </div>
        </Reveal>

        <div className="marquee">
          <p className="cap">Technologies we build with</p>
          <div className="mq-mask">
            {/*
              The preview duplicated the track in JS (`mq.innerHTML += …`) for
              the -50% loop. Rendering both copies here means the loop is
              seamless without JS too; the second copy is hidden from
              assistive tech so the list isn't read out twice.
            */}
            <div className="mq-track">
              {[false, true].map((duplicate) =>
                TECHNOLOGIES.map((tech) => (
                  <span
                    key={`${duplicate ? "b" : "a"}-${tech.name}`}
                    className={tech.className}
                    aria-hidden={duplicate || undefined}
                  >
                    {tech.name}
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
