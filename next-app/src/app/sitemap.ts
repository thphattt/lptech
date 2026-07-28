import type { MetadataRoute } from "next"

import { LOCALES, type AppRoute } from "@/i18n/routing"
import { absoluteUrl } from "@/lib/seo"

/**
 * Chỉ liệt kê route đã có trang thật. Sitemap chứa URL 404 làm Google giảm tin
 * cậy toàn bộ file — CI sẽ kiểm điều này.
 *
 * Sprint 2 trở đi: thêm các route động bằng `content.getAllSlugs()`.
 * Phase 2 (khi có /en): thêm namespace xhtml để khai bản dịch từng URL.
 */
const LIVE_ROUTES: AppRoute[] = ["/"]

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    LIVE_ROUTES.map((route) => ({
      url: absoluteUrl(locale, route),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
    })),
  )
}
