// app/[locale]/layout.tsx
import { Inter, Newsreader } from "next/font/google"
import { notFound } from "next/navigation"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import type { ReactNode } from "react"

import { routing } from "@/i18n/routing"

// 1. CSS Global (đường dẫn relative từ app/[locale]/ lên app/)
import "../globals.css"

// 2. Provider & Components
import GSAPProvider from "@/components/providers/GSAPProvider"
import Navbar from "@/components/NavBar" // <-- Import Navbar (chứa SiteNav)

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
})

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

  // Bắt buộc cho prerender static
  setRequestLocale(locale)

  return (
    <html lang={locale} className={`${inter.variable} ${newsreader.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased overflow-x-clip">
        {/*
          === THỨ TỰ WRAPPER QUAN TRỌNG ===
          1. GSAPProvider (Lenis) ngoài cùng — quản lý scroll toàn body
          2. NextIntlClientProvider — cung cấp locale context cho Link/useTranslations
          3. Navbar + Main — nằm TRONG Provider
        */}
        <GSAPProvider>
          <NextIntlClientProvider>
            {/* Navbar fixed hiển thị trên cùng nhờ CSS z-index, nhưng DOM phải nằm đây */}
            <Navbar />

            <main id="main-content" className="relative z-10">
              {children}
            </main>
          </NextIntlClientProvider>
        </GSAPProvider>
      </body>
    </html>
  )
}