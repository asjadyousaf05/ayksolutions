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

/**
 * The hero video loads after mount (poster first, one file per device), so
 * crawlers never see a <video src> in the HTML. VideoObject structured
 * data is what makes the video discoverable for video indexing.
 */
const heroVideo = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Inside the Novalix software house",
  description:
    "A short look inside Novalix, the software house building websites, online stores, POS, cloud inventory and custom software for businesses that live on enquiries.",
  thumbnailUrl: ["https://www.novalix.tech/home/hero-video-poster.webp"],
  uploadDate: "2026-12-18T00:00:00+05:00",
  duration: "PT9S",
  contentUrl: "https://www.novalix.tech/home/hero-video-desktop.mp4",
  embedUrl: "https://www.novalix.tech/",
  publisher: { "@id": "https://www.novalix.tech/#organization" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroVideo) }}
      />
      <HomePageClient />
    </>
  );
}
