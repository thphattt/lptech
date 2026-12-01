import { useTranslations } from "next-intl"

import { BrandWordmark } from "@/components/ui/brand-wordmark"
import { Link } from "@/i18n/navigation"

/**
 * Footer — Ft5 Statement: một câu đóng trang, kèm một dòng pháp nhân.
 * Không dùng bốn cột link kèm hàng icon mạng xã hội.
 * Dòng pháp nhân hiển thị khi có thông tin thật (mục 2.3).
 * design.md §4.5
 */
export function SiteFooter() {
  const t = useTranslations("footer")

  return (
    <footer className="bg-background px-6 py-14">
      <div className="mx-auto max-w-280">
        {/* Logo + statement */}
        <div className="flex flex-col gap-3 mb-12">
          <Link href="/" aria-label="lptech">
            <BrandWordmark className="h-[18px] w-auto text-white" />
          </Link>
          <p className="text-ink-38 max-w-[28ch] text-[0.8125rem] leading-relaxed">
            {t("statement")}
          </p>
        </div>

        {/* Dòng pháp nhân — render khi có translation legalEntity */}
        {t.rich("legalEntity", {}) && (
          <div className="text-ink-52 text-[0.8125rem] mb-8">
            {t("legalEntity")}
          </div>
        )}

        {/* Hàng dưới: copyright + link pháp lý */}
        <div className="border-line-flat text-ink-38 flex flex-wrap justify-between gap-4 border-t pt-8 text-[0.8125rem]">
          <span>{t("copyright", { year: new Date().getFullYear() })}</span>
          <span className="flex items-center gap-4">
            <Link href="/privacy" className="transition-colors hover:text-ink-52">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink-52">
              {t("terms")}
            </Link>
            <span>{t("location")}</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
