"use client";

import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { MEMBERSHIP_PILLARS } from "../data/community-data";

export function MembershipSection() {
  return (
    <div id="membership" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800 shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-700" />
          <span>Membership &amp; Association Model</span>
        </span>

        <h2 className="mt-3.5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
          Become Part of the{" "}
          <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
            Kings &amp; Queens Community.
          </span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Membership brings together digital platform access and association
          participation. Platform subscription charges are kept clearly distinct
          from association contributions.
        </p>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        {MEMBERSHIP_PILLARS.map((pillar, idx) => {
          const isPrimary = pillar.emphasis === "primary";
          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex h-full flex-col rounded-[1.75rem] border p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] ${
                isPrimary
                  ? "border-teal-500/50 bg-gradient-to-b from-white via-teal-50/35 to-white shadow-[0_20px_48px_rgba(15,118,110,0.12)]"
                  : "border-slate-200/85 bg-white/95"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    isPrimary
                      ? "bg-teal-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  {pillar.category}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900">
                {pillar.title}
              </h3>

              <p className="mt-1.5 text-xs font-semibold text-teal-700">
                {pillar.chargeType}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-4">
                {pillar.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${
                  isPrimary
                    ? "bg-teal-700 text-white shadow-sm hover:bg-teal-800"
                    : "border border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                }`}
              >
                <span>Contact Us for Membership Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
