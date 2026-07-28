import { defineRouting } from "next-intl/routing"

/**
 * Locale đang bật. Phase 1 chỉ tiếng Việt — xem ADR-09 trong KIEN-TRUC-HE-THONG.md.
 * Phase 2 đổi thành `["vi", "en"] as const` và bảng dưới đây chạy được ngay.
 */
export const LOCALES = ["vi"] as const
export const DEFAULT_LOCALE = "vi"

export type AppLocale = (typeof LOCALES)[number]

/**
 * Bảng đường dẫn — nguồn sự thật duy nhất cho mọi URL của site.
 *
 * Khóa là route nội bộ (khớp thư mục trong `src/app/[locale]/`),
 * giá trị là đường dẫn hiển thị theo từng ngôn ngữ.
 *
 * Cột `en` khai sẵn ngay Phase 1 dù chưa có nội dung: khai muộn nghĩa là lúc
 * thêm `/en` phải đụng lại vào routing, mà đổi cấu trúc URL sau khi đã có thứ
 * hạng là mất hết.
 */
export const PATHNAME_TABLE = {
  "/": { vi: "/", en: "/" },
  "/services": { vi: "/dich-vu", en: "/services" },
  "/services/[slug]": { vi: "/dich-vu/[slug]", en: "/services/[slug]" },
  "/case-studies": { vi: "/du-an", en: "/case-studies" },
  "/case-studies/[slug]": { vi: "/du-an/[slug]", en: "/case-studies/[slug]" },
  "/process": { vi: "/quy-trinh", en: "/process" },
  "/pricing": { vi: "/bang-gia", en: "/pricing" },
  "/about": { vi: "/ve-chung-toi", en: "/about" },
  "/blog": { vi: "/blog", en: "/blog" },
  "/blog/[slug]": { vi: "/blog/[slug]", en: "/blog/[slug]" },
  "/contact": { vi: "/lien-he", en: "/contact" },
  "/get-a-quote": { vi: "/bao-gia", en: "/get-a-quote" },
  "/privacy": { vi: "/chinh-sach-bao-mat", en: "/privacy-policy" },
  "/terms": { vi: "/dieu-khoan", en: "/terms" },
} as const

export type AppRoute = keyof typeof PATHNAME_TABLE

/**
 * Lọc bảng trên xuống còn các locale đang bật. Giữ đúng một nguồn sự thật:
 * Phase 2 chỉ cần thêm "en" vào LOCALES, không sửa bảng.
 */
const pathnames = Object.fromEntries(
  Object.entries(PATHNAME_TABLE).map(([route, byLocale]) => [
    route,
    Object.fromEntries(
      LOCALES.map((locale) => [locale, (byLocale as Record<string, string>)[locale]]),
    ),
  ]),
) as { [Route in AppRoute]: Record<AppLocale, string> }

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,

  // Luật 3: không locale nào là "gốc", mọi URL đều có prefix.
  localePrefix: "always",

  // Luật 1: không đoán ngôn ngữ theo cookie hay Accept-Language.
  // Googlebot crawl từ IP Mỹ — auto-redirect làm bản /vi không được index.
  localeDetection: false,

  // Header Link rel="alternate" chỉ có nghĩa khi có từ hai locale. Bật cùng /en.
  alternateLinks: false,

  pathnames,
})
