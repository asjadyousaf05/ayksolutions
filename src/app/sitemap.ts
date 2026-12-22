import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { projectsData } from "@/data/caseStudies";
import { posts } from "@/data/posts";

const domain = "https://www.novalix.tech";
const entry = (path: string): MetadataRoute.Sitemap[number] => ({ url: `${domain}${path}` });

const belgiumLanguages = {
  "en-BE": `${domain}/be/en/web-design-belgium/`,
  "fr-BE": `${domain}/be/fr/creation-site-web-belgique/`,
  "nl-BE": `${domain}/be/nl/webdesign-belgie/`,
  "x-default": `${domain}/be/en/web-design-belgium/`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  // The homepage and Insights listing change whenever a post lands, so
  // their lastmod tracks the newest post instead of staying blank.
  const latestPost = posts.reduce((max, post) => (post.date > max ? post.date : max), "");
  return [
    { url: `${domain}/`, lastModified: latestPost },
    ...["/services/", "/projects/", "/about/", "/contact/", "/pricing/"].map(entry),
    { url: `${domain}/insights/`, lastModified: latestPost },
    ...[...new Set(Object.values(belgiumLanguages))].map((url) => ({
      url,
      alternates: { languages: belgiumLanguages },
    })),
    entry("/sa/en/web-design-saudi-arabia/"),
    entry("/au/en/small-business-web-design/"),
    entry("/ae/en/web-design-sharjah/"),
    ...services.map((service) => entry(`/services/${service.slug}/`)),
    ...projectsData.map((project) => entry(`/projects/${project.slug}/`)),
    ...posts.map((post) => ({
      url: `${domain}/insights/${post.slug}/`,
      lastModified: post.date,
    })),
  ];
}
