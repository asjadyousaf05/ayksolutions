"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { businessIdentity } from "@/data/businessIdentity";

/**
 * The desktop bar carries five links, the way the v7 design does: the logo is
 * the way home and "Start a project" goes to /contact, so all seven routes
 * stay one click away without the bar overflowing a laptop. The mobile menu
 * lists every route in full.
 */
const desktopLinks = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
] as const;

const mobileLinks = [
  { href: "/", label: "Home" },
  ...desktopLinks,
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Language switcher — SEO rules (Asjad asked for professional + SEO-friendly):
 * every option is a real crawlable <a href> to a real page, never JS-only
 * translation and never an IP redirect. The site genuinely publishes four
 * languages: English site-wide, French and Dutch Belgium pages, and full
 * Arabic Saudi + Sharjah pages (real RTL content, indexable — added
 * 2026-12-22 when the Arabic pages were built properly; before that Arabic
 * was a noindex placeholder and deliberately not offered).
 * Mapping is predictable: on a page with a translated equivalent each
 * language goes to that exact equivalent (the same URLs declared in
 * hreflang); anywhere else French/Dutch land on their Belgium page,
 * Arabic lands on the Arabic Saudi page, and English stays put.
 */
const BELGIUM = {
  en: "/be/en/web-design-belgium/",
  fr: "/be/fr/creation-site-web-belgique/",
  nl: "/be/nl/webdesign-belgie/",
} as const;
const SAUDI = {
  en: "/sa/en/web-design-saudi-arabia/",
  ar: "/sa/ar/",
} as const;
const SHARJAH = {
  en: "/ae/en/web-design-sharjah/",
  ar: "/ae/ar/web-design-sharjah/",
} as const;
type Lang = "en" | "fr" | "nl" | "ar";
const LANGUAGES: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "ar", label: "العربية", short: "AR" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "nl", label: "Nederlands", short: "NL" },
];
function currentLang(pathname: string): Lang {
  if (pathname.startsWith("/be/fr/")) return "fr";
  if (pathname.startsWith("/be/nl/")) return "nl";
  if (pathname.startsWith("/sa/ar") || pathname.startsWith("/ae/ar")) return "ar";
  return "en";
}
function langHref(pathname: string, lang: Lang): string {
  const onBelgium = Object.values(BELGIUM).some((href) => pathname.startsWith(href));
  if (onBelgium) return lang === "ar" ? SAUDI.ar : BELGIUM[lang];
  const onSaudi = Object.values(SAUDI).some((href) => pathname.startsWith(href));
  if (onSaudi) {
    if (lang === "ar") return SAUDI.ar;
    if (lang === "en") return SAUDI.en;
    return BELGIUM[lang];
  }
  const onSharjah = Object.values(SHARJAH).some((href) => pathname.startsWith(href));
  if (onSharjah) {
    if (lang === "ar") return SHARJAH.ar;
    if (lang === "en") return SHARJAH.en;
    return BELGIUM[lang];
  }
  if (lang === "en") return pathname;
  if (lang === "ar") return SAUDI.ar;
  return BELGIUM[lang];
}
function langHrefLang(pathname: string, lang: Lang): string {
  const href = langHref(pathname, lang);
  if (href === SAUDI.ar) return "ar-SA";
  if (href === SHARJAH.ar) return "ar-AE";
  if (href === SAUDI.en) return "en-SA";
  if (href === SHARJAH.en) return "en-AE";
  if (lang === "fr") return "fr-BE";
  if (lang === "nl") return "nl-BE";
  return "en-BE";
}

function ArrowChip() {
  return (
    <span className="chip">
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M4 12L12 4M5.5 4H12v6.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lang = currentLang(pathname);

  // v7 flips the bar once the dark hero has passed underneath it.
  useEffect(() => {
    let frame = 0;
    let last: boolean | null = null;
    const check = () => {
      frame = 0;
      const next = window.scrollY > window.innerHeight - 90;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // A menu left open across a navigation would cover the new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  /**
   * Transparent with white text only over the homepage hero. Inner pages open
   * on light heroes, so they start in the solid state; opening the mobile
   * menu also forces it, which gives the panel the bar's own blurred white
   * background instead of needing a second one.
   */
  const solid = !isHome || scrolled || open;
  const quietBorder = solid ? "rgba(11,13,16,.14)" : undefined;

  return (
    <header className={`nvx nav${solid ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Novalix home" onClick={() => setOpen(false)}>
          novalix<i>.</i>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {desktopLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              // The preview has no active rule, so the current page keeps the
              // hover underline permanently rather than inventing a new mark.
              style={
                isActive(link.href)
                  ? { opacity: 1, boxShadow: "inset 0 -2px 0 var(--red,#E8332A)" }
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-cta">
          {/* Five links, the address and the button don't fit below ~1280px. */}
          <a
            className="nav-mail hidden min-[1280px]:block"
            href={`mailto:${businessIdentity.email}`}
          >
            {businessIdentity.email}
          </a>

          {/*
            Language toggle where the dark/light button used to sit. A
            <details> disclosure keeps the links in the server HTML for
            crawlers while behaving like a normal dropdown for people.
          */}
          <details className="lang-menu">
            <summary
              aria-label={`Language: ${LANGUAGES.find((l) => l.code === lang)?.label}. Change language`}
              style={quietBorder ? { borderColor: quietBorder } : undefined}
            >
              <Globe size={16} aria-hidden="true" />
              <span>{lang.toUpperCase()}</span>
              <ChevronDown size={14} aria-hidden="true" className="lang-chev" />
            </summary>
            <div className="lang-list" role="list">
              {LANGUAGES.map((option) => (
                <a
                  key={option.code}
                  href={langHref(pathname, option.code)}
                  hrefLang={langHrefLang(pathname, option.code)}
                  lang={option.code}
                  aria-current={option.code === lang ? "true" : undefined}
                  className={option.code === lang ? "on" : undefined}
                >
                  <span>{option.label}</span>
                  <span className="lang-short">{option.short}</span>
                  {option.code === lang && <Check size={15} aria-hidden="true" />}
                </a>
              ))}
            </div>
          </details>

          <Link className="btn btn-red" href="/contact">
            Start a project <ArrowChip />
          </Link>

          <button
            type="button"
            className="burger"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            // The preview's burger border is a white hairline for the hero;
            // on the solid bar it would vanish.
            style={quietBorder ? { borderColor: quietBorder } : undefined}
          >
            <span style={open ? { transform: "translateY(2px) rotate(45deg)" } : undefined} />
            <span style={open ? { transform: "translateY(-2px) rotate(-45deg)" } : undefined} />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          style={{ borderTop: "1px solid rgba(11,13,16,.08)" }}
          className="min-[921px]:hidden"
        >
          <div
            className="wrap"
            style={{ display: "block", height: "auto", paddingTop: 8, paddingBottom: 28 }}
          >
            <nav aria-label="Mobile navigation">
              <ul style={{ listStyle: "none" }}>
                {mobileLinks.map((link) => (
                  <li key={link.href} style={{ borderBottom: "1px solid rgba(11,13,16,.07)" }}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "15px 0",
                        fontSize: 19,
                        fontWeight: 500,
                        letterSpacing: "-.01em",
                        color: isActive(link.href) ? "var(--red,#E8332A)" : "inherit",
                      }}
                    >
                      {link.label}
                      {isActive(link.href) && (
                        <span
                          aria-hidden="true"
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: "var(--red,#E8332A)",
                          }}
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lang-mobile" aria-label="Language">
              {LANGUAGES.map((option) => (
                <a
                  key={option.code}
                  href={langHref(pathname, option.code)}
                  hrefLang={langHrefLang(pathname, option.code)}
                  lang={option.code}
                  aria-current={option.code === lang ? "true" : undefined}
                  className={option.code === lang ? "on" : undefined}
                >
                  {option.label}
                </a>
              ))}
            </div>
            {/*
              Inline display is load-bearing: v7 hides `.nav .btn` below
              560px to keep the bar to a logo and a burger, and that rule
              would otherwise take this button with it.
            */}
            <Link
              className="btn btn-red"
              href="/contact"
              onClick={() => setOpen(false)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                height: 56,
                marginTop: 22,
              }}
            >
              Start a project <ArrowChip />
            </Link>
            <a
              href={`mailto:${businessIdentity.email}`}
              style={{
                display: "block",
                marginTop: 18,
                textAlign: "center",
                fontSize: 15,
                fontWeight: 500,
                opacity: 0.7,
              }}
            >
              {businessIdentity.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
