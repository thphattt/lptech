"use client";

import { Wand2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Service } from "@/lib/content";

/* ==========================================
   INTERFACE & DATA MAPPING
   ========================================== */
interface ServiceGridProps {
  services: Service[];
}

// Map Service (từ content) sang Item (UI Framer style)
function mapToFramerItem(service: Service, index: number) {
  return {
    id: service.slug,
    number: `/0${index + 1}`,
    title: service.title,
    description: service.excerpt,
  };
}

type FramerItem = ReturnType<typeof mapToFramerItem>;

/* ==========================================
   CARD COMPONENT (Memoized)
   ========================================== */
function ServiceCard({ item, index, count }: { item: FramerItem; index: number; count: number }) {
  const isLast = index === count - 1;

  return (
    <article
      className="group relative flex flex-col"
      style={{
        minHeight: "480px",
        padding: "64px 32px",
        minWidth: 0,
        boxSizing: "border-box",
        backgroundColor: "transparent",
        transition: "background-color 0.3s ease, border-color 0.3s ease",
        borderRight: isLast ? "none" : "1px solid var(--line-flat, rgba(255,255,255,0.09))",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundImage = "linear-gradient(180deg, rgba(255,255,255,0.05), transparent 46%)")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundImage = "none")}
    >
      {/* Number */}
      <div style={{ fontSize: "14px", lineHeight: "20px", fontWeight: 500, marginBottom: "14px", color: "var(--ink-52)", fontFamily: "var(--font-sans)" }}>
        {item.number}
      </div>

      {/* Title */}
      <h3 style={{ fontSize: "24px", lineHeight: "30px", fontWeight: 500, margin: "0 0 24px", color: "var(--ink-100)", fontFamily: "var(--font-display)" }}>
        {item.title}
      </h3>

      {/* Description */}
      <p style={{ fontSize: "16px", lineHeight: "24px", color: "var(--ink-52)", margin: 0, fontFamily: "var(--font-sans)" }}>
        {item.description}
      </p>

      {/* Link Arrow (Hidden on mobile, show on hover/focus) */}
      <Link
        href={{ pathname: "/services/[slug]", params: { slug: item.id } }}
        className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 text-[var(--accent)] hover:text-[var(--ink-100)]"
        aria-label={`Xem chi tiết ${item.title}`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </article>
  );
}

/* ==========================================
   MAIN COMPONENT
   ========================================== */
export function ServiceGrid({ services }: ServiceGridProps) {
  const t = useTranslations("services");
  const items = services.map(mapToFramerItem);

  return (
    <section
      id="dich-vu"
      className="relative py-20 md:py-32 px-6 md:px-12"
      style={{ backgroundColor: "var(--bg-base, #000)" }}
      aria-labelledby="services-heading"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* ---- HEADER (Framer Style) ---- */}
        <header className="service-header mb-16 md:mb-24">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 rounded-full bg-[var(--bg-elevated,#0a0a0a)] px-6 py-2.5 mb-8 border border-[var(--line-flat, rgba(255,255,255,0.09))] shadow-[inset_1.5px_1.5px_2px_rgba(255,255,255,0.1)]">
            <Wand2 className="size-5 text-[var(--accent)]" aria-hidden="true" strokeWidth={1.5} />
            <span className="text-[var(--ink-88)] text-sm font-medium tracking-normal font-sans">
              {t("page.title") || "Dịch vụ"}
            </span>
          </div>

          {/* Title + Intro Row */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "80px" /* gap prop from Framer */
          }}>
            <h2 id="services-heading" style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              lineHeight: "1.125",
              letterSpacing: "-0.03em",
              fontWeight: 500,
              margin: 0,
              fontFamily: "var(--font-display)",
              paddingBlockStart: "0.1em", /* Fix dấu tiếng Việt */
            }}>
              <span style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "var(--ink-100)",
              }}>
                {t("heading.prefix") || "Dịch vụ"} {" "}
              </span>
              <span style={{
                background: "var(--title-fill)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                {t("heading.highlight") || "cốt lõi"}
              </span>
            </h2>

            <p style={{
              fontSize: "16px",
              lineHeight: "24px",
              color: "var(--ink-52)",
              maxWidth: "526px",
              flex: "1 1 320px",
              margin: 0,
              fontFamily: "var(--font-sans)",
            }}>
              {t("intro")}
            </p>
          </div>
        </header>

        {/* ---- GRID (Framer Style) ---- */}
        <div
          className="service-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            border: "1px solid var(--line-flat, rgba(255,255,255,0.09))",
            borderRadius: "24px",
            overflow: "hidden",
            backgroundColor: "var(--bg-base, #000)",
          }}
          role="list"
          aria-label={t("page.title") || "Danh sách dịch vụ"}
        >
          {items.map((item, index) => (
            <ServiceCard key={item.id} item={item} index={index} count={items.length} />
          ))}
        </div>
      </div>
    </section>
  );
}