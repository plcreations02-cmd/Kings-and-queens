"use client";

import { Network } from "lucide-react";
import { motion } from "motion/react";
import {
  ECOSYSTEM_CAROUSEL_ITEMS,
  EMPLOYEE_CAPABILITIES,
  MARKETPLACE_CAPABILITIES,
  VENDOR_CAPABILITIES,
} from "../data/ecosystem-data";
import type { EcosystemPillar, GroupCapability } from "../types";
import { EcosystemIcon } from "./ecosystem-icon";
import { EmployeeVisual } from "./employee-visual";
import { MarketplaceVisual } from "./marketplace-visual";
import { VendorVisual } from "./vendor-visual";

function CapabilityList({
  items,
  accentClass,
}: {
  items: GroupCapability[];
  accentClass: string;
}) {
  return (
    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-start gap-2.5 rounded-xl border border-slate-200/75 bg-white/85 p-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-colors hover:border-teal-300/80"
        >
          <div
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${accentClass}`}
          >
            <EcosystemIcon name={item.iconName} className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold leading-snug text-slate-900 sm:text-[13px]">
              {item.label}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
              {item.detail}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function pillarBadgeClasses(pillar: EcosystemPillar) {
  switch (pillar) {
    case "marketplace":
      return "bg-teal-50 text-teal-800 border-teal-200/70";
    case "employee":
      return "bg-cyan-50 text-cyan-800 border-cyan-200/70";
    case "vendor":
      return "bg-emerald-50 text-emerald-800 border-emerald-200/70";
  }
}

export function BusinessEcosystemSection() {
  const loopItems = [...ECOSYSTEM_CAROUSEL_ITEMS, ...ECOSYSTEM_CAROUSEL_ITEMS];

  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-[#e9f0f4] via-[#f4f8fa] to-white py-20 text-slate-900 sm:py-24"
    >
      {/* Subtle atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-12%] h-[420px] w-[420px] rounded-full bg-teal-200/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-40 h-[400px] w-[400px] rounded-full bg-cyan-200/20 blur-3xl"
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
            <Network className="h-3.5 w-3.5 text-teal-700" />
            <span>Connected Business Ecosystem</span>
          </div>

          <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
            Everything Your PG Business Needs,{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              Connected.
            </span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Manage your PG resources, employees and service partners through one
            connected ecosystem designed to simplify everyday operations and
            support business growth.
          </p>

          {/* Compact anchor pills for the 3 visual zones */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full border border-teal-200/80 bg-teal-50/90 px-3 py-1 text-xs font-semibold text-teal-800">
              01 · PG Owner Marketplace
            </span>
            <span className="rounded-full border border-cyan-200/80 bg-cyan-50/90 px-3 py-1 text-xs font-semibold text-cyan-800">
              02 · Employee Management
            </span>
            <span className="rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-800">
              03 · Vendor Management
            </span>
          </div>
        </motion.div>

        {/* Three Unified Visual Zones */}
        <div className="mt-12 space-y-8 sm:mt-14 sm:space-y-10">
          {/* Group A — PG Owner Marketplace */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] backdrop-blur-sm sm:p-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-teal-200/80 bg-teal-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-teal-800">
                01 · PG Owner Marketplace
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.9rem] sm:leading-[1.15]">
                Buy, Sell &amp; Grow Your PG Business
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Access a dedicated marketplace built for PG owners to discover
                properties, trade room furniture and appliances, and unlock new
                expansion opportunities.
              </p>
              <CapabilityList
                items={MARKETPLACE_CAPABILITIES}
                accentClass="bg-teal-50 text-teal-700"
              />
            </div>

            <div className="lg:col-span-6">
              <MarketplaceVisual />
            </div>
          </motion.div>

          {/* Group B — Employee Management (Flipped Visual Left / Copy Right) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] backdrop-blur-sm sm:p-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="order-2 lg:order-1 lg:col-span-6">
              <EmployeeVisual />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-cyan-200/80 bg-cyan-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-cyan-800">
                02 · Employee Management
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.9rem] sm:leading-[1.15]">
                Your Team, Better Managed
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Keep staff onboarding, role assignments, attendance patterns,
                payroll structure and day-to-day team communication organized in
                one calm workspace.
              </p>
              <CapabilityList
                items={EMPLOYEE_CAPABILITIES}
                accentClass="bg-cyan-50 text-cyan-700"
              />
            </div>
          </motion.div>

          {/* Group C — Vendor Management */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-8 rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] backdrop-blur-sm sm:p-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-800">
                03 · Vendor Management
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.9rem] sm:leading-[1.15]">
                Connect With Trusted Service Partners
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Build a reliable network of verified service providers across
                every maintenance category — with clear coordination, reminders,
                ratings and payment tracking.
              </p>
              <CapabilityList
                items={VENDOR_CAPABILITIES}
                accentClass="bg-emerald-50 text-emerald-700"
              />
            </div>

            <div className="lg:col-span-6">
              <VendorVisual />
            </div>
          </motion.div>
        </div>

        {/* Combined Compact Horizontal Feature Carousel (Left -> Right Infinite Loop) */}
        <div className="ecosystem-carousel relative mt-10 overflow-hidden rounded-3xl border border-slate-200/85 bg-white/95 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:mt-12 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-16"
          />

          <div className="ecosystem-marquee-track flex w-max items-stretch gap-4 px-2 py-1 sm:gap-5 sm:px-2.5">
            {loopItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="group flex w-[250px] shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/75 p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)] sm:w-[275px] lg:w-[290px]"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 text-teal-700 transition-colors duration-300 group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                    <EcosystemIcon name={item.iconName} className="h-4 w-4" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${pillarBadgeClasses(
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
