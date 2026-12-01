import { useTranslations } from "next-intl"

const STEP_KEYS = ["discovery", "scope", "build", "handover", "postHandover"] as const

/**
 * Quy trình — layout Agenciy: eyebrow căn giữa + card đánh số theo hàng.
 * Bước cuối là "sau bàn giao" (chờ 2.7, 2.8).
 * design.md §4.1
 */
export function Process() {
  const t = useTranslations("process")

  return (
    <section id="quy-trinh" className="bg-background px-6 py-28">
      <div className="mx-auto max-w-280">
        {/* Eyebrow + heading căn giữa — pattern Agenciy */}
        <div className="mb-14 text-center">
          <p className="text-ink-52 mb-4 text-xs font-medium tracking-[0.2em] uppercase">
            {t("heading")}
          </p>
          <h2 className="font-display text-ink-100 mx-auto max-w-xl text-[clamp(1.75rem,3vw+0.5rem,2.5rem)] font-normal leading-[1.18]">
            {t("intro")}
          </h2>
        </div>

        {/* 5 bước — card có số thứ tự, viền subtle */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEP_KEYS.map((key, index) => (
            <div
              key={key}
              className="border-line-flat rounded-card flex flex-col border bg-white/[0.025] p-7"
            >
              {/* Số thứ tự trong ô vuông */}
              <div className="border-line-flat mb-5 flex size-11 items-center justify-center rounded-xl border bg-white/[0.04]">
                <span className="text-ink-72 text-sm font-medium tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-ink-100 mb-2 text-lg font-medium tracking-[-0.015em]">
                {t(`steps.${key}.title`)}
              </h3>

              <p className="text-ink-52 text-[0.9375rem] leading-relaxed">
                {t(`steps.${key}.body`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
