import { posts } from "@/data/blog";
import { watches } from "@/data/watches";
import { getSiteUrl } from "@/lib/site";

export default function sitemap() {
  const baseUrl = getSiteUrl().replace(/\/+$/, "");

  const productEntries = watches
    .filter((watch) => typeof watch?.slug === "string" && watch.slug.length > 0)
    .map((watch) => ({
      url: `${baseUrl}/watch/${watch.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const blogEntries = posts.map(({ slug }) => ({
    url: `${baseUrl}/blog/${slug}`,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productEntries,
    { url: `${baseUrl}/blog` },
    ...blogEntries,
    { url: `${baseUrl}/policies` },
  ];
}