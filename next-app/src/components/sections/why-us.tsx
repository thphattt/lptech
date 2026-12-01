import { useTranslations } from "next-intl"

/**
 * "Vì sao chọn lptech" — danh sách hai cột, ngăn bằng hairline --line-flat, không thẻ.
 * Mỗi mục một nỗi lo (serif display) + một đến hai câu trả lời (Inter).
 * Sáu mục: năm mục đã xong, mục thứ sáu về sở hữu và bàn giao chờ 2.8.
 * design.md §4.1
 */
export function WhyUs() {
  const t = useTranslations("whyUs")

  // Only render items that have translations (item 5 awaits 2.8)
  const itemCount = 5

  return (
    <section
      id="vi-sao-chon-lptech"
      className="bg-background px-6 py-24"
    >
      <div className="mx-auto max-w-280">
        <div className="mb-14 max-w-[42ch]">
          <h2 className="font-display text-ink-100 mb-3 text-[clamp(1.75rem,3vw+0.5rem,2.5rem)] font-normal leading-[1.18]">
            {t("heading")}
          </h2>
          <p className="text-ink-52 leading-relaxed">{t("intro")}</p>
        </div>

        {/* Danh sách hai cột từ 768px, một cột bên dưới */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {Array.from({ length: itemCount }, (_, index) => (
            <div
              key={index}
              className={`border-t border-line-flat last:border-b py-8 ${index > 0 && index % 2 === 0 ? "md:border-t-0 md:border-l" : ""} md:pl-8`}
            >
              <h3 className="font-display text-ink-100 mb-3 text-xl font-normal leading-[1.18] tracking-[-0.015em]">
                {t(`items.${index}.title`)}
              </h3>
              <p className="text-ink-52 text-[0.9375rem] leading-relaxed">
                {t(`items.${index}.body`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
