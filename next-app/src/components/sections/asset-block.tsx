"use client"

import { useTranslations } from "next-intl"

/**
 * Khối "tài sản" — hai cột danh sách, không thẻ, không icon.
 * Trái: "Xây" (Setup). Phải: "Giữ và phát triển" (Operate).
 * design.md §4.1
 */
export function AssetBlock() {
  const t = useTranslations("assetBlock")
  const tSetup = useTranslations("assetBlock.setup")
  const tOperate = useTranslations("assetBlock.operate")

  // Number of items in each column (from translation file)
  const setupItemCount = 4
  const operateItemCount = 4

  return (
    <section id="tai-san" className="bg-background px-6 py-24">
      <div className="mx-auto max-w-280">
        {/* Tiêu đề S2 + intro */}
        <div className="mb-14 max-w-[42ch]">
          <h2 className="font-display text-ink-100 text-[clamp(1.75rem,3vw+0.5rem,2.5rem)] font-normal leading-[1.18]">
            {t("heading")}
          </h2>
          <p className="text-ink-52 leading-relaxed mt-3">
            {t("intro")}
          </p>
        </div>

        {/* Hai cột danh sách */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Cột trái: Xây */}
          <div className="border-line-flat border-l-2 pl-6">
            <h3 className="text-ink-88 mb-4 text-base font-medium tracking-[-0.015em]">
              {tSetup("heading")}
            </h3>
            <ul className="space-y-3 text-ink-52 leading-relaxed">
              {Array.from({ length: setupItemCount }, (_, index) => (
                <li key={index} className="text-[0.9375rem]">
                  {tSetup(`items.${index}`)}
                </li>
              ))}
            </ul>
          </div>

          {/* Cột phải: Giữ và phát triển */}
          <div className="border-line-flat border-l-2 pl-6">
            <h3 className="text-ink-88 mb-4 text-base font-medium tracking-[-0.015em]">
              {tOperate("heading")}
            </h3>
            <ul className="space-y-3 text-ink-52 leading-relaxed">
              {Array.from({ length: operateItemCount }, (_, index) => (
                <li key={index} className="text-[0.9375rem]">
                  {tOperate(`items.${index}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}