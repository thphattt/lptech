import { useTranslations } from "next-intl"

import { HeroCta } from "@/components/sections/hero-cta"
import { Link } from "@/i18n/navigation"

/**
 * Hero — 100svh, căn giữa, nền là sương (do page.tsx đặt).
 * Server component; chỉ nút CTA biến hình là client.
 */
export function Hero() {
  const t = useTranslations("hero")
  const tSite = useTranslations("site")

  return (
    // pt-28 chừa chỗ cho nav — nav dùng position: fixed nên không còn chiếm
    // chỗ trong luồng, nội dung hero sẽ chui xuống dưới nó nếu không đệm.
    <section className="relative flex flex-1 flex-col items-center justify-center px-6 pt-28 pb-14">
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center justify-center gap-12 text-center">
        <div>
          {/* Trắng đặc chứ không ink-88: scrim đã hạ còn 45% để Prism hiện rõ,
              nên chữ nhỏ cần mọi điểm tương phản lấy được. Bóng đổ gánh phần
              còn thiếu — xem design.md §6bis. */}
          <p className="anim-tagline text-halo text-ink-100 mb-4 text-[10px] font-medium tracking-[0.2em] uppercase md:text-[11px]">
            {tSite("tagline")}
          </p>

          {/* line-height 1,18 + padding-block-start 0.1em (trong .title-gradient):
              ở 1,1 thì dấu của ế ộ ữ bị cắt và hộp gradient không bao hết dấu. */}
          <h1 className="anim-title title-gradient title-halo font-display mx-auto mb-6 max-w-4xl text-[2rem] font-medium tracking-[-0.
01em] md:text-[56px] whitespace-nowrap" dangerouslySetInnerHTML={{ __html: t("title") }} />

        </div>

        <div className="anim-cta flex min-h-12.5 w-full justify-center">
          <HeroCta
            label={t("cta")}
            emailLabel={t("emailLabel")}
            placeholder={t("emailPlaceholder")}
            submittedPlaceholder={t("emailSubmitted")}
            submitLabel={t("submit")}
          />
        </div>

        <div className="anim-demo">
          <Link
            href="/case-studies"
            className="text-halo text-ink-88 hover:text-ink-72 text-[13px] font-medium tracking-[0.02em] transition-colors"
          >
            {t("secondary")}
          </Link>
        </div>
      </div>
    </section>
  )
}
