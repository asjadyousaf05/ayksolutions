import Link from "next/link";
import { businessIdentity, whatsappLink } from "@/data/businessIdentity";

/**
 * These six are written out rather than imported from src/data/services.ts.
 * That module carries every service page's full copy and its icons, and the
 * footer sits inside the client layout, so importing it here would ship all
 * of it in the JavaScript of every page for the sake of six links.
 */
const serviceLinks = [
  { href: "/services/custom-websites", label: "Custom websites" },
  { href: "/services/web-apps", label: "Web applications" },
  { href: "/services/wordpress", label: "WordPress" },
  { href: "/services/shopify-ecommerce", label: "Shopify & e-commerce" },
  { href: "/services/custom-software", label: "Custom software" },
  { href: "/services/inventory", label: "Inventory & POS" },
] as const;

const companyLinks = [
  { href: "/projects", label: "Selected work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Free concept" },
] as const;

/**
 * Markets with a page of their own link to it — the old footer carried these
 * internal links and the Belgium, Saudi and Australia pages still need them.
 * The UAE entry points at the Sharjah page; Pakistan has no page yet, so it
 * stays a plain label.
 */
const markets = [
  { label: "Saudi Arabia", href: "/sa/en/web-design-saudi-arabia/", lang: undefined },
  { label: "UAE · Sharjah", href: "/ae/en/web-design-sharjah/", lang: undefined },
  { label: "السعودية", href: "/sa/ar/", lang: "ar" },
  { label: "الشارقة وعجمان", href: "/ae/ar/web-design-sharjah/", lang: "ar" },
  { label: "Belgium", href: "/be/en/web-design-belgium/", lang: undefined },
  { label: "Belgique", href: "/be/fr/creation-site-web-belgique/", lang: "fr" },
  { label: "België", href: "/be/nl/webdesign-belgie/", lang: "nl" },
  { label: "Australia", href: "/au/en/small-business-web-design/", lang: undefined },
  { label: "Pakistan", href: undefined, lang: undefined },
] as const;

export function Footer() {
  return (
    <footer className="nvx nvx-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link className="logo" href="/" aria-label="Novalix home">
              novalix<i>.</i>
            </Link>
            <p className="foot-blurb">
              A software house building websites, online stores, POS, cloud inventory and custom
              software for businesses that live on enquiries.
            </p>
            <div className="foot-markets">
              {markets.map((market) =>
                market.href ? (
                  <Link key={market.label} href={market.href} lang={market.lang}>
                    <span>{market.label}</span>
                  </Link>
                ) : (
                  <span key={market.label}>{market.label}</span>
                ),
              )}
            </div>
          </div>

          <nav aria-label="Services">
            <p className="foot-h">Services</p>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="foot-h">Company</p>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              <li>
                <a href="https://dine3d.app" target="_blank" rel="noopener noreferrer">
                  Dine3D — our product
                </a>
              </li>
            </ul>
          </nav>

          <div className="foot-contact">
            <p className="foot-h">Talk to us</p>
            <p>
              <a href={`mailto:${businessIdentity.email}`}>{businessIdentity.email}</a>
            </p>
            {/* Label above number, never beside it: on one line the column
                was too narrow and both numbers broke mid-number. */}
            <a
              className="foot-wa"
              href={whatsappLink(
                businessIdentity.whatsapp.pakistan.digits,
                "Hi Novalix, I'd like to discuss a project.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <small>WhatsApp · Pakistan</small>
              <span>{businessIdentity.whatsapp.pakistan.phone}</span>
            </a>
            <a
              className="foot-wa"
              href={whatsappLink(
                businessIdentity.whatsapp.belgium.digits,
                "Hi Novalix, I'd like to discuss a project.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <small>WhatsApp · Belgium</small>
              <span>{businessIdentity.whatsapp.belgium.phone}</span>
            </a>
            <p className="foot-addr">
              {businessIdentity.addressLabel}
              <br />
              {businessIdentity.streetAddress}, {businessIdentity.postalCode}{" "}
              {businessIdentity.city}
            </p>
          </div>
        </div>

        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {businessIdentity.name}. Websites and software that bring
            you customers.
          </span>
          <span className="l">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
          </span>
        </div>

        <div className="giant" aria-hidden="true">
          novalix<i>.</i>
        </div>
      </div>
    </footer>
  );
}
