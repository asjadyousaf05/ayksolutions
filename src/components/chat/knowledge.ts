/**
 * Novalix chat — the only facts the assistant is allowed to state.
 *
 * Everything here mirrors the live pricing page and the work we can
 * actually point at. The local brain (brain.ts) and the server route
 * (/api/chat) both read from this file, so a price can never be updated
 * in one place and left stale in the other.
 *
 * Rules that shaped this file:
 * - Starting-from prices only, with the final quote confirmed in writing.
 * - No ranking guarantees, no invented clients, stats or office claims.
 * - The monthly blogs/SEO plan has no public rate yet, so the chat says
 *   it is scoped and quoted rather than guessing a number.
 */

import { businessIdentity, whatsappLink } from "@/data/businessIdentity";

export const CHAT_FACTS = {
  email: businessIdentity.email,
  whatsappPakistan: businessIdentity.whatsapp.pakistan,
  whatsappBelgium: businessIdentity.whatsapp.belgium,
  /** Honest wording for the Brussels address — never a walk-in office. */
  belgiumContact: `${businessIdentity.streetAddress}, ${businessIdentity.postalCode} ${businessIdentity.city}`,
  markets: "Saudi Arabia, the UAE, Belgium, Australia, the US, Canada and Pakistan",
  replyTime: "within one business day",
  timeline:
    "A standard business website is usually 7–14 working days depending on content; larger builds take longer, and the timeline is confirmed in your quote.",
  payment: "50% upfront to book the work in, and the rest after you've reviewed the agreed build.",
  concept:
    "We start with a free homepage concept, so you see the design direction before you commit to the full build.",
  quote:
    "The final total depends on pages, features and languages, and we confirm it in writing before any work starts.",
} as const;

export type ChatPrice = {
  id: string;
  name: string;
  price: string;
  note: string;
};

/** Public starting-from prices, exactly as the pricing page lists them. */
export const CHAT_PRICES: ChatPrice[] = [
  {
    id: "business",
    name: "Business website",
    price: "from $699",
    note: "Up to 10 custom pages, lead forms, WhatsApp, blog, SEO-ready structure",
  },
  {
    id: "ecommerce",
    name: "Ecommerce store",
    price: "from $899",
    note: "Shopify or custom, product structure, checkout, payment or COD setup",
  },
  {
    id: "automation",
    name: "AI lead automation",
    price: "from $499",
    note: "Website assistant, FAQ setup, lead capture, human handoff",
  },
  {
    id: "software",
    name: "Custom software, POS & inventory",
    price: "Quoted",
    note: "After a free scoping call — the scope varies too much for a package price",
  },
];

export const CHAT_CARE: ChatPrice[] = [
  {
    id: "website-care",
    name: "Website Care",
    price: "$59/mo",
    note: "Backups, security checks, minor changes, form testing, support",
  },
  {
    id: "ecommerce-care",
    name: "Ecommerce Care",
    price: "$99/mo",
    note: "Product updates, banners, discounts, store maintenance, support",
  },
];

export type ChatProject = {
  name: string;
  kind: string;
  detail: string;
  href: string;
};

/** Real work only — each one links to its case-study page. */
export const CHAT_PROJECTS: ChatProject[] = [
  {
    name: "Tamkeen Zone",
    kind: "Saudi Arabia · Corporate",
    detail: "Corporate website for a Saudi business, built to look credible to serious buyers.",
    href: "/projects/tamkeen-zone",
  },
  {
    name: "EBN AL ARAB",
    kind: "Saudi Arabia · Modular buildings",
    detail:
      "Website for a Saudi modular-buildings company, with services buyers can actually compare.",
    href: "/projects/ebn-al-arab",
  },
  {
    name: "Royal Essence",
    kind: "Shopify · Fragrance",
    detail: "Shopify fragrance store with scent profiles and a checkout built for mobile shoppers.",
    href: "/projects/royal-essence",
  },
  {
    name: "Dine3D",
    kind: "Our own product · Restaurant POS",
    detail:
      "Restaurant POS we build and run ourselves — ordering, tables and inventory in one place.",
    href: "/projects/dine3d",
  },
  {
    name: "Tool Mixo",
    kind: "Our own product · Online tools",
    detail:
      "109 free PDF and image tools in eight languages, over 1,000 URLs — the same speed and SEO discipline we build for clients.",
    href: "/projects/toolmixo",
  },
];

export const CHAT_SERVICES = [
  { name: "Custom websites", href: "/services/custom-websites" },
  { name: "Web applications", href: "/services/web-apps" },
  { name: "WordPress", href: "/services/wordpress" },
  { name: "Shopify & ecommerce", href: "/services/shopify-ecommerce" },
  { name: "Custom software", href: "/services/custom-software" },
  { name: "Inventory & POS", href: "/services/inventory" },
] as const;

/** WhatsApp deep link to the primary line, with the brief prefilled. */
export function primaryWhatsapp(message: string) {
  return whatsappLink(businessIdentity.whatsapp.pakistan.digits, message);
}

export function belgiumWhatsapp(message: string) {
  return whatsappLink(businessIdentity.whatsapp.belgium.digits, message);
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Novalix, I'd like to talk about a website for my business.";

/**
 * Service labels accepted by /api/contact. These match the contact page
 * options, so a chat lead lands in the same buckets as a form lead.
 */
export const LEAD_SERVICES = {
  website: "Custom Website Development",
  wordpress: "WordPress Websites",
  ecommerce: "Shopify & E-commerce",
  software: "Custom Software Solutions",
  inventory: "Inventory Management",
  other: "Other",
} as const;
