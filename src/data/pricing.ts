/**
 * Novalix public pricing — single source of truth.
 * The pricing page AND the chat assistant read this file, so a price
 * change here updates both. Never hardcode a package price elsewhere.
 */

export type CurrencyCode = "USD" | "SAR" | "EUR" | "GBP";

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rate: number;
}

export const currencies: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", label: "$ USD", symbol: "$", rate: 1 },
  SAR: { code: "SAR", label: "﷼ SAR", symbol: "SAR ", rate: 3.75 },
  EUR: { code: "EUR", label: "€ EUR", symbol: "€", rate: 0.92 },
  GBP: { code: "GBP", label: "£ GBP", symbol: "£", rate: 0.79 },
};

export function formatPrice(usdPrice: number, currencyCode: CurrencyCode): string {
  const curr = currencies[currencyCode];
  if (currencyCode === "USD") return `${curr.symbol}${usdPrice}`;
  if (currencyCode === "SAR") {
    const raw = usdPrice * curr.rate;
    const rounded = Math.round(raw / 10) * 10 - 1;
    return `${curr.symbol}${rounded > 0 ? rounded : Math.round(raw)}`;
  }
  if (currencyCode === "EUR") {
    const raw = usdPrice * curr.rate;
    const rounded = Math.round(raw / 5) * 5 - 1;
    return `${curr.symbol}${rounded > 0 ? rounded : Math.round(raw)}`;
  }
  if (currencyCode === "GBP") {
    const raw = usdPrice * curr.rate;
    const rounded = Math.round(raw / 5) * 5 - 1;
    return `${curr.symbol}${rounded > 0 ? rounded : Math.round(raw)}`;
  }
  return `${curr.symbol}${Math.round(usdPrice * curr.rate)}`;
}

export interface PricingPlan {
  id: string;
  title: string;
  subtitle: string;
  priceUSD: number;
  popular?: boolean;
  features: string[];
  buttonText: string;
  footerText: string;
  trustTag?: string;
}

export const mainPlans: PricingPlan[] = [
  {
    id: "business",
    title: "Business Growth",
    subtitle:
      "For small and growing businesses that need a stronger website, better lead generation and custom functionality.",
    priceUSD: 699,
    popular: true,
    trustTag: "Most selected by growing businesses",
    features: [
      "Up to 10 custom pages",
      "Premium responsive design",
      "Lead-generation landing sections",
      "Advanced contact and enquiry forms",
      "WhatsApp and email integrations",
      "Blog or content management",
      "Basic analytics setup",
      "SEO-ready page structure",
      "Speed and performance optimization",
      "Custom animations and interactions",
      "30 days post-launch support",
      "Two revision rounds",
    ],
    buttonText: "Grow Your Business",
    footerText: "Best for agencies, schools, clinics, restaurants and professional companies.",
  },
  {
    id: "ecommerce",
    title: "Ecommerce Store",
    subtitle:
      "For brands that want to sell products through a modern and professional online store.",
    priceUSD: 899,
    features: [
      "Shopify or custom ecommerce setup",
      "Professional homepage design",
      "Product and collection structure",
      "Mobile shopping optimization",
      "Product-page design",
      "Cart and checkout improvements",
      "Shipping and policy-page setup",
      "Payment or COD configuration",
      "WhatsApp order support",
      "Basic ecommerce SEO",
      "Analytics integration",
      "30 days post-launch support",
    ],
    buttonText: "Launch Your Store",
    footerText: "Best for ecommerce brands, Instagram sellers and product-based businesses.",
  },
  {
    id: "ai-automation",
    title: "AI Lead Automation",
    subtitle:
      "For businesses that want to automate enquiries, customer questions and lead collection.",
    priceUSD: 499,
    features: [
      "Website AI assistant",
      "Business FAQ setup",
      "Lead information collection",
      "Human handoff workflow",
      "Email or Google Sheets integration",
      "Appointment or callback requests",
      "Custom business knowledge setup",
      "Basic conversation analytics",
      "One automation workflow",
      "30 days technical support",
    ],
    buttonText: "Automate Your Leads",
    footerText: "Best for businesses receiving repeated customer enquiries.",
  },
];

export const carePlans = [
  {
    title: "Website Care",
    priceUSD: 59,
    features: [
      "Regular backups",
      "Security checks",
      "Minor content changes",
      "Form testing",
      "Performance monitoring",
      "Technical support",
    ],
  },
  {
    title: "Ecommerce Care",
    priceUSD: 99,
    features: [
      "Product updates",
      "Banner and collection changes",
      "Store maintenance",
      "Discount setup",
      "Technical support",
      "Basic SEO improvements",
    ],
  },
];
