'use client'; // <--- BẮT BUỘC PHẢI CÓ

import { useTranslations } from "next-intl"

import { StickyNavShell } from "@/components/sections/sticky-nav-shell"
import { BrandWordmark } from "@/components/ui/brand-wordmark"
import { Link } from "@/i18n/navigation"

/**
 * Nav hai dạng:
 *  · Lúc vào trang — thanh ngang hết bề rộng, không nền, không viền.
 *  · Cuộn quá 80px — co thành pill liquid glass, dính đầu màn hình.
 *
 * Chỉ có lớp vỏ là client component. Toàn bộ nội dung dưới đây render trên
 * server, nên chữ đã dịch không phải đi xuống bundle.
 *
 * Ẩn ba link giữa dưới 768px, giữ logo + CTA.
 *
 * Ô logo là wordmark LPTECH vẽ riêng (BrandWordmark), thay dấu hoa thị
 * placeholder cũ. Cấu trúc N5 không đổi — xem BRAND.html §10.
 */
export function SiteNav() {
  const t = useTranslations("nav")
  const tSite = useTranslations("site")

  return (
    <StickyNavShell>
      <div className="nav-inner liquid-glass">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-halo flex items-center text-white"
            aria-label={tSite("name")}
          >
            <BrandWordmark className="h-[15px] w-auto" />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/services"
              className="text-halo text-ink-88 text-sm font-medium transition-colors hover:text-white"
            >
              {t("services")}
            </Link>
            <Link
              href="/case-studies"
              className="text-halo text-ink-88 text-sm font-medium transition-colors hover:text-white"
            >
              {t("caseStudies")}
            </Link>
            <Link
              href="/process"
              className="text-halo text-ink-88 text-sm font-medium transition-colors hover:text-white"
            >
              {t("process")}
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="text-halo text-sm font-medium whitespace-nowrap text-white transition-colors hover:text-white/80"
          >
            {t("contact")}
          </Link>
          <Link
            href="/get-a-quote"
            className="nav-cta liquid-glass text-halo rounded-full px-6 py-2 text-sm font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </StickyNavShell>
  )
}