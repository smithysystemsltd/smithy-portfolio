import type { MetadataRoute } from "next"
import { publishedCaseStudies } from "@/app/data/case-studies"
import { academyPrograms } from "@/app/data/academy"
import { siteConfig } from "@/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/about/", "/services/", "/portfolio/", "/contact/", "/academy/", "/academy/institutions/", "/academy/apply/"].map((path) => ({
      url: `${siteConfig.siteUrl}${path}`,
      changeFrequency: "monthly" as const,
    })),
    ...academyPrograms.map((program) => ({
      url: `${siteConfig.siteUrl}/academy/${program.slug}/`,
      changeFrequency: "monthly" as const,
    })),
    ...publishedCaseStudies.map((study) => ({
      url: `${siteConfig.siteUrl}/portfolio/${study.slug}/`,
      changeFrequency: "monthly" as const,
    })),
  ]
}
