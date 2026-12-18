import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";

const title = "Novalix — Websites, Online Stores, POS & Custom Software";
const description =
  "A software house building websites, online stores, POS, cloud inventory and custom software for businesses that live on enquiries. See a free concept first.";

/**
 * The layout still carries the older POS-first wording, so the homepage sets
 * its own title and description here. Open Graph is repeated in full because
 * Next replaces the whole object rather than merging it, and a partial one
 * would drop the share image.
 */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.novalix.tech/" },
  openGraph: {
    title,
    description,
    images: ["/opengraph-image"],
    type: "website",
    url: "https://www.novalix.tech/",
    siteName: "Novalix",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
