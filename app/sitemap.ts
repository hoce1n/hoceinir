import type { MetadataRoute } from "next"
import { getAllPublishedArticles } from "@/lib/data/articles"

const siteUrl = "https://hoce1n.ir"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllPublishedArticles()

  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/articles`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articles.map((article) => ({
      url: `${siteUrl}/articles/${encodeURIComponent(article.slug)}`,
      lastModified: article.date ?? undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
