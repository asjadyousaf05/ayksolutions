/**
 * Video sitemap for the homepage hero video.
 *
 * Next's MetadataRoute.Sitemap has no video extension, so this is a plain
 * route handler returning the same XML Google documents for video
 * sitemaps. It describes the exact file the homepage <video> element and
 * VideoObject schema point at — keep all three in sync if the hero video
 * is ever replaced. Referenced from robots.txt.
 */
export const dynamic = "force-static";

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>https://www.novalix.tech/</loc>
    <video:video>
      <video:thumbnail_loc>https://www.novalix.tech/home/hero-video-poster.webp</video:thumbnail_loc>
      <video:title>Inside the Novalix software house</video:title>
      <video:description>A short look inside Novalix, the software house building websites, online stores, POS, cloud inventory and custom software for businesses that live on enquiries.</video:description>
      <video:content_loc>https://www.novalix.tech/home/hero-video-desktop.mp4</video:content_loc>
      <video:duration>9</video:duration>
      <video:publication_date>2026-12-18T00:00:00+05:00</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:requires_subscription>no</video:requires_subscription>
      <video:live>no</video:live>
    </video:video>
  </url>
</urlset>
`;

export function GET() {
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
