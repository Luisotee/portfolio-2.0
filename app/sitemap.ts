import type { MetadataRoute } from "next"

import { privacy } from "@/content/privacy"
import { site } from "@/content/site"
import { orderedWorks, workPath } from "@/lib/works"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...orderedWorks.map((w) => ({ url: `${site.url}${workPath(w.slug)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    {
      url: `${site.url}${privacy.path}`,
      lastModified: privacy.effective,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]
}
