"use client";

import { HeartHandshake } from "lucide-react";
import { motion } from "motion/react";
import { WELFARE_ITEMS } from "../data/community-data";
import { CommunityIcon } from "./community-icon";

export function WelfareCarousel() {
  const loopItems = [...WELFARE_ITEMS, ...WELFARE_ITEMS];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[2rem] border border-slate-200/80 bg-white/85 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] backdrop-blur-sm sm:p-7"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200/80 bg-cyan-50 px-3 py-1 text-[11px] font-semibold text-cyan-800">
            <HeartHandshake className="h-3.5 w-3.5 text-cyan-700" />
            <span>PG Owner Welfare &amp; Professional Support</span>
          </span>
          <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.85rem]">
            Support Beyond PG Management.
          </h3>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-slate-500">
          Informational support pathways — no guaranteed legal outcomes or
          unconfirmed professional services implied.
        </p>
      </div>

      {/* Elegant Horizontal Feature Showcase (Left -> Right Infinite Loop) */}
      <div className="welfare-carousel relative mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50/80 to-white p-3 sm:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-14"
        />

        <div className="welfare-marquee-track flex w-max items-stretch gap-3.5 px-1 py-0.5 sm:gap-4">
          {loopItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="group flex w-[245px] shrink-0 flex-col rounded-2xl border border-slate-200/85 bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-600/35 hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] sm:w-[270px]"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-200/70 bg-cyan-50 text-cyan-700 transition-colors group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                <CommunityIcon name={item.iconName} className="h-4 w-4" />
              </div>
              <h4 className="text-sm font-semibold tracking-tight text-slate-900">
                {item.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
