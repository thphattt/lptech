import type { Metadata } from "next"
import { setRequestLocale } from "next-intl/server"

import { Hero } from "@/components/sections/hero"
import { HeroBackdrop } from "@/components/sections/hero-backdrop"
import { SiteNav } from "@/components/sections/site-nav"
import { buildMetadata, organizationJsonLd } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  return buildMetadata({
    locale,
    route: "/",
    title: "Phần mềm dựng riêng cho cách bạn vận hành",
    description:
      "Chúng tôi xây web app và website cho doanh nghiệp vừa và nhỏ đang chạy bằng Excel và giấy tờ. Khoảng giá công khai, bàn giao có cam kết.",
  })
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD do mình sinh, không phải input người dùng.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd(locale)),
        }}
      />

      {/* Nền hero xếp ba lớp, thứ tự không đảo được:
          z-0 Prism (WebGL, nạp sau khi vẽ xong) · z-1 scrim · z-10 nội dung.
          Scrim là thứ duy nhất giữ chữ đọc được trên trường màu động của Prism
          — gỡ nó ra là chữ tụt xuống dưới AA ngay. Xem ADR-15.
          Nền động chỉ nằm trong khối này. Dưới fold là đen phẳng. */}
      <main className="relative flex min-h-svh flex-col overflow-hidden">
        <HeroBackdrop />
        <div className="hero-scrim" aria-hidden="true" />
        <SiteNav />
        <Hero />
      </main>
    </>
  )
}
