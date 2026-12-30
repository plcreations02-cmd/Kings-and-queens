"use client";

import { Layers } from "lucide-react";
import { motion } from "motion/react";
import { OPERATIONS_TICKER_ITEMS } from "../data/operations-data";
import type { OperationsPillar } from "../types";
import { FinanceCard } from "./finance-card";
import { MaintenanceCard } from "./maintenance-card";
import { OperationsIcon } from "./operations-icon";
import { ProcurementCard } from "./procurement-card";

function pillarBadgeClass(pillar: OperationsPillar) {
  switch (pillar) {
    case "maintenance":
      return "border-teal-200/75 bg-teal-50 text-teal-800";
    case "procurement":
      return "border-cyan-200/75 bg-cyan-50 text-cyan-800";
    case "finance":
      return "border-emerald-200/75 bg-emerald-50 text-emerald-800";
  }
}

export function OperationsSupportSection() {
  const loopItems = [...OPERATIONS_TICKER_ITEMS, ...OPERATIONS_TICKER_ITEMS];

  return (
    <section
      id="operations"
      className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-white via-[#f3f7fa] to-[#eaf1f5] py-20 text-slate-900 sm:py-24"
    >
      {/* Atmospheric background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-10%] h-[380px] w-[380px] rounded-full bg-teal-200/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-[-10%] h-[360px] w-[360px] rounded-full bg-emerald-200/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800 shadow-sm">
            <Layers className="h-3.5 w-3.5 text-teal-700" />
            <span>Operations &amp; Financial Ecosystem</span>
          </div>

          <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
            Run Your PG{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              Operations Smarter
            </span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Simplify everyday PG requirements, coordinate essential services and
            explore financial support opportunities through the Kings &amp; Queens
            ecosystem.
          </p>
        </motion.div>

        {/* Three-Part Balanced Composition */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-3 lg:gap-7">
          <MaintenanceCard />
          <ProcurementCard />
          <FinanceCard />
        </div>

        {/* Compact Unified Horizontal Carousel (Right -> Left Infinite Loop) */}
        <div className="operations-carousel relative mt-10 overflow-hidden rounded-3xl border border-slate-200/85 bg-white/95 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:mt-12 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-16"
          />

          <div className="operations-marquee-track flex w-max items-stretch gap-4 px-2 py-1 sm:gap-5 sm:px-2.5">
            {loopItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="group flex w-[250px] shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/75 p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)] sm:w-[275px] lg:w-[290px]"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 text-teal-700 transition-colors duration-300 group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                    <OperationsIcon name={item.iconName} className="h-4 w-4" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${pillarBadgeClass(
                      item.pillar,
                    )}`}
                  >
                    {item.pillarLabel}
                  </span>
                </div>
                <h4 className="text-[15px] font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
