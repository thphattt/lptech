"use client";

import { useTranslations } from "next-intl";

export function ProcessSection() {
  const t = useTranslations("process");
  const steps = [
    {
      num: "01",
      title: t("steps.discovery.title"),
      desc: t("steps.discovery.body"),
      duration: t("page.details.discovery.duration"),
    },
    {
      num: "02",
      title: t("steps.scope.title"),
      desc: t("steps.scope.body"),
      duration: t("page.details.scope.duration"),
    },
    {
      num: "03",
      title: t("steps.build.title"),
      desc: t("steps.build.body"),
      duration: t("page.details.build.duration"),
    },
    {
      num: "04",
      title: t("steps.handover.title"),
      desc: t("steps.handover.body"),
      duration: t("page.details.handover.duration"),
    },
    {
      num: "05",
      title: t("steps.postHandover.title"),
      desc: t("steps.postHandover.body"),
      duration: t("page.details.postHandover.duration"),
    },
  ];

  return (
    <section className="relative py-20 md:py-32 px-6 md:px-12" style={{ backgroundColor: "var(--bg-base, #000)" }} aria-labelledby="process-heading">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <header className="mb-16 md:mb-24 text-center max-w-2xl mx-auto">
          <p className="text-[var(--ink-52)] font-[var(--font-body)] uppercase tracking-[0.2em] text-sm mb-4">{t("heading")}</p>
          <h2 id="process-heading" className="font-[var(--font-display)] text-[clamp(40px,6vw,80px)] leading-[1.1] font-normal text-[var(--ink-100)]" style={{ background: "linear-gradient(180deg, var(--ink-100) 0%, var(--ink-72) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", paddingBlockStart: "0.1em" }}>
            {t("page.heading")} <br />
            <span style={{ color: "var(--accent)", WebkitTextFillColor: "var(--accent)" }}>{t("page.highlight")}</span>
          </h2>
        </header>

        <div className="relative flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* LEFT: STICKY SIDEBAR */}
          <aside className="relative lg:w-[120px] flex-shrink-0 z-10" aria-hidden="true">
            <svg className="absolute left-[50px] top-0 bottom-0 w-1 -translate-x-1/2 pointer-events-none" viewBox="0 0 1 100" preserveAspectRatio="none">
              <path d="M0.5,0 L0.5,100" fill="none" stroke="var(--line-flat)" strokeWidth="2" strokeLinecap="round" />
            </svg>

            <div className="space-y-0" style={{ height: `${steps.length * 180}px` }}>
              {steps.map((step) => (
                <div key={step.num} className="relative flex items-start pb-[180px] first:pt-0" style={{ minHeight: "180px" }}>
                  <div className="relative z-10 w-[100px] text-right pr-6">
                    <div className="font-[var(--font-display)] text-[64px] leading-none text-[var(--ink-38)]">{step.num}</div>
                    <div className="absolute right-0 top-[12px] w-3 h-3 rounded-full bg-[var(--line-flat)] border-2 border-[var(--bg-base)]" />
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* RIGHT: CONTENT */}
          <div className="lg:flex-1 space-y-20 pb-20">
            {steps.map((step) => (
              <article key={step.num} className="relative pl-4 md:pl-8 border-l border-[var(--line-flat)]">
                <div className="flex items-baseline gap-4 mb-3">
                  <span className="font-[var(--font-body)] text-[var(--ink-52)] uppercase tracking-[0.1em] text-xs">{t("steps.prefix")} {step.num}</span>
                  <time className="font-[var(--font-body)] text-[var(--ink-52)] text-sm">{step.duration}</time>
                </div>
                <h3 className="font-[var(--font-display)] text-2xl md:text-3xl leading-[1.2] text-[var(--ink-100)] mb-3">{step.title}</h3>
                <p className="text-[var(--ink-72)] text-base md:text-lg leading-relaxed max-w-xl">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}