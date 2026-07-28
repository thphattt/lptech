import { useTranslations } from "next-intl"

import { Link } from "@/i18n/navigation"

/**
 * Nav N5 — pill nổi, liquid glass. Ẩn ba link giữa dưới 768px, giữ logo + CTA.
 * Server component: 0 KB JS.
 */
export function SiteNav() {
  const t = useTranslations("nav")
  const tSite = useTranslations("site")

  return (
    <nav className="anim-nav relative z-20 w-full p-6">
      <div className="liquid-glass glass-pill mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-halo flex items-center gap-2 text-lg font-semibold tracking-[-0.02em] text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
              className="size-6"
            >
              <path d="M3 12h18M12 3v18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
            </svg>
            {tSite("name")}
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
            className="liquid-glass text-halo rounded-full px-6 py-2 text-sm font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </nav>
  )
}
