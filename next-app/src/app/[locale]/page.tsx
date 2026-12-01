import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

// Import các Section MỚI (Hallmark + GSAP Scroll Experience)
import { ServiceGrid } from "@/components/sections/service-grid";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FooterSection } from "@/components/sections/FooterSection";

import { buildMetadata, organizationJsonLd } from "@/lib/seo";
import { content } from "@/lib/content";

// Hero & HeroBackdrop vẫn giữ nguyên (đã chốt)
import { Hero } from "@/components/sections/hero";
import { HeroBackdrop } from "@/components/sections/hero-backdrop";



export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    locale,
    route: "/",
    title: "LPTech | Khẳng định thương hiệu cho doanh nghiệp",
    description: "Chúng tôi xây web app và website - tài sản số cho doanh nghiệp.",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations(); // Dùng cho JSON-LD, SkipLink...
  const services = await content.listServices(locale);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd(locale)),
        }}
      />

      {/* Skip Link (Accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground"
      >
        {t("nav.skipToContent")}
      </a>

      {/*
         HERO SECTION (Đã chốt - Giữ nguyên)
         Lưu ý: Navbar đã ở layout.tsx, KHÔNG render SiteNav ở đây nữa.
      */}
      <section aria-labelledby="hero-heading" style={{ position: "relative", zIndex: 10 }}>
        <div className="relative flex min-h-svh flex-col overflow-hidden">
          <HeroBackdrop />
          <div className="hero-scrim" aria-hidden="true" />
          <Hero />
        </div>
      </section>

      {/* MAIN CONTENT - CÁC SECTION MỚI DƯỚI FOLD */}
      <main id="main-content" className="relative z-10" style={{ backgroundColor: "var(--bg-base, #000)" }}>
        {/* 1. Services (Framer Style + GSAP Entrance) */}
        <ServiceGrid services={services} />

        {/* 2. Process (Sticky Sidebar + DrawSVG Scrub + SplitText) */}
        <ProcessSection />

        {/* 3. Pricing (Pin Features + Horizontal Scroll + Price Tween) */}
        <PricingSection />

        {/* 4. Footer (Statement + SplitText Scrub + Parallax Blob) */}
        <FooterSection />
      </main>
    </>
  );
}