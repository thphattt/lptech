import { Inter, Newsreader } from "next/font/google"
import { notFound } from "next/navigation"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import type { ReactNode } from "react"

import { routing } from "@/i18n/routing"

import "../globals.css"

/**
 * Body. Inter là font variable nên một file phủ hết dải 300–600.
 */
const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
})

/**
 * Display cho /vi. Newsreader có subset vietnamese đầy đủ và có trục
 * optical-size — heading đẩy lên `opsz 72` qua .title-gradient.
 * Phase 2 thêm Instrument Serif cho /en; token --font-display đã sẵn sàng.
 */
const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  // Bắt buộc để trang render tĩnh — thiếu dòng này next-intl chuyển sang dynamic.
  setRequestLocale(locale)

  return (
    <html lang={locale} className={`${inter.variable} ${newsreader.variable}`}>
      {/* Provider là bắt buộc: <Link> của next-intl là client component và đọc
          locale từ context này. Bỏ đi thì prerender /vi lỗi ngay lúc build. */}
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
