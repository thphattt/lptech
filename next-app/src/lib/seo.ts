import type { Metadata } from "next"

import {
  DEFAULT_LOCALE,
  LOCALES,
  PATHNAME_TABLE,
  type AppRoute,
} from "@/i18n/routing"

/**
 * Một nguồn sự thật cho metadata. Không trang nào tự viết thẻ meta —
 * quên canonical hay OG image một lần là mất một trang khỏi kết quả tìm kiếm.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "")

export const SITE_NAME = "lptech"
const DEFAULT_OG_IMAGE = "/og/default.png"

/** Dựng URL tuyệt đối cho một route nội bộ ở một locale. */
export function absoluteUrl(locale: string, route: AppRoute, slug?: string) {
  const table = PATHNAME_TABLE[route] as Record<string, string>
  const localized = table[locale] ?? table[DEFAULT_LOCALE]
  const path = slug ? localized.replace("[slug]", slug) : localized

  return `${SITE_URL}/${locale}${path === "/" ? "" : path}`
}

/**
 * Canonical + hreflang.
 *
 * Phase 1 chỉ một locale nên `languages` chỉ có một mục và chưa cần x-default.
 * Helper vẫn viết đầy đủ ngay từ đầu: lúc thêm /en chỉ cần LOCALES dài ra,
 * không phải sờ lại từng trang.
 */
export function buildAlternates(route: AppRoute, slug?: string) {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, absoluteUrl(locale, route, slug)]),
  )

  return {
    canonical: absoluteUrl(DEFAULT_LOCALE, route, slug),
    languages:
      LOCALES.length > 1
        ? { ...languages, "x-default": absoluteUrl(DEFAULT_LOCALE, route, slug) }
        : languages,
  }
}

type BuildMetadataInput = {
  locale: string
  route: AppRoute
  slug?: string
  title: string
  description: string
  ogImage?: string
  /** Bài blog và case study truyền vào để sinh og:type article. */
  publishedAt?: string
  noIndex?: boolean
}

export function buildMetadata({
  locale,
  route,
  slug,
  title,
  description,
  ogImage,
  publishedAt,
  noIndex,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(locale, route, slug)
  const image = ogImage ?? DEFAULT_OG_IMAGE

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: buildAlternates(route, slug),
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: publishedAt ? "article" : "website",
      siteName: SITE_NAME,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      url,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      ...(publishedAt ? { publishedTime: publishedAt } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}

/* ── JSON-LD ─────────────────────────────────────────────────────────────── */

export function organizationJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/${locale}`,
    description:
      "Xây web app và website cho doanh nghiệp vừa và nhỏ đang cần số hóa.",
    areaServed: "VN",
    knowsLanguage: ["vi"],
  }
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function faqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}
