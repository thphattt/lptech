"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { tweenNumber } from "@/lib/gsap-free-helpers";

/* ==========================================
   DATA
   ========================================== */
const features = [
  "Dedicated PM & Tech Lead",
  "Thiết kế UI/UX (Figma)",
  "Frontend: Next.js, Tailwind, GSAP",
  "Backend: NestJS, PostgreSQL, Redis",
  "CI/CD: GitLab, Docker, K8s",
  "Testing: Unit, E2E (Playwright)",
  "Documentation & Storybook",
  "Warranty 3 tháng / Support SLA",
  "Source code ownership",
  "Performance Audit (Lighthouse 90+)",
];

const plans = [
  {
    name: "Starter",
    price: { m: 1500, y: 1200 },
    unit: "triệu VNĐ",
    cta: "Bắt đầu dự án",
    featured: false,
    specs: ["1 Platform", "1 PM + 2 Devs", "4 Sprints", "Basic CI/CD", "Email Support"],
  },
  {
    name: "Professional",
    price: { m: 3500, y: 2800 },
    unit: "triệu VNĐ",
    cta: "Tư vấn giải pháp",
    featured: true,
    specs: [
      "Multi-platform",
      "1 PM + 4 Devs + 1 QA",
      "8 Sprints",
      "Full CI/CD + K8s",
      "Slack Support 12/7",
      "Security Audit",
    ],
  },
  {
    name: "Enterprise",
    price: { m: 6000, y: 4800 },
    unit: "triệu VNĐ",
    cta: "Liên hệ báo giá",
    featured: false,
    specs: [
      "Unlimited",
      "Team mở rộng",
      "Sprint tùy chỉnh",
      "Private Cloud / On-premise",
      "Dedicated Support 24/7",
      "SLA Uptime 99.9%",
      "Source Code Escrow",
    ],
  },
];

/* ==========================================
   CHECK ICON (Inline SVG Component)
   ========================================== */
function CheckIcon({ className = "w-4 h-4 flex-shrink-0 text-[var(--accent)]", ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      className={className}
      {...props}
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ==========================================
   MAIN COMPONENT
   ========================================== */
export function PricingSection() {
  const t = useTranslations("pricing");
  const [yearly, setYearly] = useState(true);
  const priceRefs = useRef<(HTMLSpanElement | null)[]>([]);

  /* ==========================================
     PRICE TOGGLE HANDLER
     ========================================== */
  const handleToggle = () => {
    const next = !yearly;
    setYearly(next);
    plans.forEach((p, i) => {
      const el = priceRefs.current[i];
      if (el) tweenNumber(el, next ? p.price.y : p.price.m);
    });
  };

  /* ==========================================
     RENDER
     ========================================== */
  return (
    <section
      className="relative py-20 md:py-32 px-6 md:px-12"
      style={{ backgroundColor: "var(--bg-base, #000)" }}
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* ---- HEADER ---- */}
        <header
          className="mb-16 md:mb-24 text-center max-w-2xl mx-auto"
        >
          <p className="text-[var(--ink-52)] font-[var(--font-body)] uppercase tracking-[0.2em] text-sm mb-4">
            {t("title")} {/* "Khoảng giá tham khảo" */}
          </p>
          <h2
            id="pricing-heading"
            className="font-[var(--font-display)] text-[clamp(40px,6vw,80px)] leading-[1.1] font-normal text-[var(--ink-100)]"
            style={{
              background: "linear-gradient(180deg, var(--ink-100) 0%, var(--ink-72) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              paddingBlockStart: "0.1em",
            }}
          >
            {t("heading")} {/* "Định giá" */}
            <br />
            <span style={{ color: "var(--accent)", WebkitTextFillColor: "var(--accent)" }}>
              {t("highlight")} {/* "minh bạch" */}
            </span>
          </h2>
        </header>

        {/* ---- TOGGLE MONTHLY / YEARLY ---- */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={handleToggle}
            className={`px-6 py-2 rounded-full text-sm font-medium uppercase tracking-[0.1em] transition-all ${
              !yearly
                ? "bg-[var(--accent)] text-black"
                : "bg-[var(--bg-elevated)] text-[var(--ink-72)] border border-[var(--line-flat)] hover:text-white"
            }`}
            aria-pressed={!yearly}
          >
            Hàng tháng
          </button>
          <button
            onClick={handleToggle}
            className={`px-6 py-2 rounded-full text-sm font-medium uppercase tracking-[0.1em] transition-all ${
              yearly
                ? "bg-[var(--accent)] text-black"
                : "bg-[var(--bg-elevated)] text-[var(--ink-72)] border border-[var(--line-flat)] hover:text-white"
            }`}
            aria-pressed={yearly}
          >
            Hàng năm <span className="text-[var(--accent)] ml-1">(Giảm 20%)</span>
          </button>
        </div>

        {/* ---- GRID: FEATURES (LEFT) + PLANS (RIGHT) ---- */}
        <div className="relative flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* LEFT: FEATURES SPEC SHEET */}
          <aside
            className="lg:w-[320px] flex-shrink-0 z-10 space-y-6 pr-8 border-r border-[var(--line-flat)]"
          >
            <h3 className="font-[var(--font-body)] uppercase tracking-[0.2em] text-[var(--ink-52)] text-xs mb-8">
              Bao gồm mọi gói
            </h3>
            <ul className="space-y-4" role="list">
              {features.map((feat) => (
                <li key={feat} className="flex items-center gap-3 text-[var(--ink-72)] text-sm leading-relaxed">
                  <CheckIcon />
                  {feat}
                </li>
              ))}
            </ul>
          </aside>

          {/* RIGHT: PLANS CARDS */}
          <div
            data-cards-wrap
            className="lg:grid lg:grid-cols-3 lg:gap-6 flex flex-row gap-6 overflow-x-auto snap-x snap-mandatory pb-6 lg:pb-0 lg:overflow-visible lg:snap-none scrollbar-hide"
            role="list"
            style={{ scrollbarWidth: "thin" }}
          >
            {plans.map((plan, i) => (
              <article
                key={plan.name}
                data-featured={plan.featured}
                className={`relative flex flex-col rounded-xl border p-8 md:p-10 flex-1 lg:flex-[1_1_30%] min-w-[300px] snap-start transition-all duration-300 ${
                  plan.featured
                    ? "border-[var(--accent)] bg-[rgba(195,197,255,0.03)] ring-1 ring-[var(--accent)] relative z-10"
                    : "border-[var(--line-flat)] bg-[var(--bg-elevated)] hover:border-[var(--ink-38)]"
                }`}
                role="listitem"
              >
                <header className="mb-8 pb-8 border-b border-[var(--line-flat)]">
                  <h3 className="font-[var(--font-display)] text-2xl text-[var(--ink-100)] mb-6">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span
                      ref={(el) => {
                        priceRefs.current[i] = el;
                      }}
                      data-val={yearly ? plan.price.y : plan.price.m}
                      className="font-[var(--font-display)] text-5xl md:text-6xl font-light text-[var(--ink-100)] tabular-nums leading-none"
                      style={{ willChange: "transform" }}
                    >
                      {(yearly ? plan.price.y : plan.price.m).toLocaleString("vi-VN")}
                    </span>
                    <span className="text-[var(--ink-52)] self-end mb-1">{plan.unit}</span>
                  </div>
                  {plan.featured && (
                    <span className="mt-4 inline-block px-3 py-1 text-xs uppercase tracking-[0.1em] bg-[var(--accent)]/10 text-[var(--accent)] rounded-full">
                      Phổ biến nhất
                    </span>
                  )}
                </header>

                <ul className="space-y-4 mb-10 flex-1" role="list">
                  {plan.specs.map((spec, j) => (
                    <li key={j} className="flex items-center gap-3 text-[var(--ink-72)] text-sm">
                      <CheckIcon />
                      {spec}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/get-a-quote"
                  className={`w-full py-4 rounded-lg font-medium uppercase tracking-[0.1em] text-sm transition-all text-center ${
                    plan.featured
                      ? "bg-[var(--accent)] text-black hover:opacity-90"
                      : "bg-transparent border border-[var(--line-flat)] text-[var(--ink-100)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}