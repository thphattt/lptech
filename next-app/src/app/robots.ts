import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/seo"

/**
 * Chỉ production mới cho index. Preview deploy có link là xem được — để Google
 * index nó là tự tạo nội dung trùng lặp với site thật.
 *
 * Kiểm lại file này trước khi launch: chặn nhầm ở đây là lỗi kinh điển làm cả
 * site không bao giờ xuất hiện trên Google.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === "production"

  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } }
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
