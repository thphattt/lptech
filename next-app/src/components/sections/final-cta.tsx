import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"

/**
 * CTA cuối trang — một dòng đóng trang với nút chính + số điện thoại, Zalo, email.
 * Không lặp lại form morph của hero. Người đọc tới cuối trang đã quyết.
 * design.md §4.5
 */
export function FinalCta() {
  const t = useTranslations("finalCta")

  return (
    <section className="bg-background px-6 py-28">
      <div className="mx-auto max-w-280">
        <div className="border-line-flat rounded-card flex flex-col items-center gap-8 border bg-white/[0.025] px-8 py-20 text-center">
          <h2 className="font-display text-ink-100 max-w-xl text-[clamp(1.75rem,3vw+0.5rem,2.5rem)] font-normal leading-[1.18]">
            {t("heading")}
          </h2>

          <p className="text-ink-52 max-w-md text-[0.9375rem] leading-relaxed">
            {t("body")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              href="/get-a-quote"
              className="liquid-glass px-8 py-3 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-90"
            >
              {t("primary")}
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-ink-52 text-sm font-medium">
              {/* TODO: thay bằng thông tin thật trước khi launch (mục 2.2). */}
              <a
                href="tel:+84000000000"
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {t("phone")}
              </a>
              <span className="text-ink-38" aria-hidden="true">·</span>
              <a
                href="https://zalo.me/0000000000"
                className="transition-colors hover:text-white whitespace-nowrap"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("zalo")}
              </a>
              <span className="text-ink-38" aria-hidden="true">·</span>
              <a
                href="mailto:hello@lptech.vn"
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {t("email")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
