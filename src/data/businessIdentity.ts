/**
 * Novalix — Central Business Identity Configuration
 *
 * Single source of truth for all business contact details.
 * Import this in Footer, Contact page, structured data, and legal pages.
 * Never hardcode these values in individual components.
 */

export const businessIdentity = {
  name: "Novalix",
  legalName: "Novalix", // Update with confirmed registered legal name
  tagline: "POS, cloud inventory and web systems",
  phone: "+32 466 31 77 14",
  phonePlain: "+32466317714", // For tel: links
  whatsappUrl:
    "https://wa.me/923275110501?text=Hi%20Novalix%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  /**
   * Both WhatsApp lines are real and both stay on the site. Pakistan is
   * Asjad's own number and the primary one; Belgium is the business
   * contact number. Pages pick the order that fits their market.
   */
  whatsapp: {
    pakistan: {
      country: "Pakistan",
      phone: "+92 327 5110501",
      phonePlain: "+923275110501",
      digits: "923275110501",
    },
    belgium: {
      country: "Belgium",
      phone: "+32 466 31 77 14",
      phonePlain: "+32466317714",
      digits: "32466317714",
    },
  },
  email: "hello@novalix.tech",
  streetAddress: "Chau. d\u2019Anvers 11",
  postalCode: "1000",
  city: "Brussels",
  cityFr: "Bruxelles",
  cityNl: "Brussel",
  country: "Belgium",
  countryCode: "BE",
  website: "https://www.novalix.tech",
  /** Label to use near the address — honest, no fake walk-in claims */
  addressLabel: "Belgium Business Contact",
} as const;

export const socialProfiles = {
  // Add confirmed social profile URLs below.
  // linkedin: "https://www.linkedin.com/company/ayk-solutions",
  // instagram: "https://www.instagram.com/ayksolutions",
} as const;

export const markets = {
  be: { name: "Belgium", flag: "🇧🇪", lang: ["en", "fr", "nl"] },
  sa: { name: "Saudi Arabia", flag: "🇸🇦", lang: ["en", "ar"] },
  au: { name: "Australia", flag: "🇦🇺", lang: ["en"] },
} as const;

/** Build a wa.me link for one of the numbers above, with a prefilled message. */
export function whatsappLink(digits: string, message: string) {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
