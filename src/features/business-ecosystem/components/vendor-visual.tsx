"use client";

import {
  BadgeCheck,
  BellRing,
  Building2,
  Droplets,
  Shield,
  Sparkles,
  Star,
  Utensils,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const VENDOR_NODES = [
  { label: "Electrical", icon: Zap, pos: "top-4 left-2 sm:left-4" },
  { label: "Plumbing", icon: Droplets, pos: "top-4 right-2 sm:right-4" },
  { label: "Housekeeping", icon: Sparkles, pos: "top-1/2 -translate-y-1/2 left-0 sm:left-1" },
  { label: "Food & Catering", icon: Utensils, pos: "top-1/2 -translate-y-1/2 right-0 sm:right-1" },
  { label: "Security", icon: Shield, pos: "bottom-4 left-2 sm:left-4" },
  { label: "Appliance Care", icon: Wrench, pos: "bottom-4 right-2 sm:right-4" },
] as const;

export function VendorVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[490px] py-2 sm:py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[2rem] bg-gradient-to-tr from-teal-200/35 via-sky-100/25 to-emerald-100/30 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.6rem] border border-slate-200/90 bg-white/95 p-4 shadow-[0_22px_50px_rgba(15,23,42,0.1)] backdrop-blur-md sm:p-5">
        {/* Connected Network Canvas — Stacked Grid on Mobile, Radial Hub on sm+ */}
        <div className="relative w-full rounded-2xl border border-slate-100 bg-gradient-to-b from-slate-50/90 via-teal-50/35 to-white p-4 sm:h-[285px] sm:p-0">
          {/* Mobile (< 640px): zero-overlap hub + 2-column category grid */}
          <div className="flex flex-col items-center sm:hidden">
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2.5 rounded-2xl border border-teal-500/30 bg-gradient-to-br from-teal-700 to-cyan-700 px-4 py-2.5 text-white shadow-[0_12px_26px_rgba(15,118,110,0.28)]"
            >
              <Building2 className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-wide">
                PG Owner Hub
              </span>
            </motion.div>

            <div
              aria-hidden="true"
              className="my-2.5 h-5 w-px border-l-2 border-dashed border-teal-700/25"
            />

            <div className="grid w-full grid-cols-2 gap-2">
              {VENDOR_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.label}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-2.5 py-2 shadow-[0_6px_16px_rgba(15,23,42,0.06)]"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="truncate text-[11px] font-semibold text-slate-800">
                      {node.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop / Tablet (sm+): radial SVG network hub */}
          <div className="relative hidden h-full w-full sm:block">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 260"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <g
                stroke="#0f766e"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              >
                <line x1="200" y1="130" x2="72" y2="38" />
                <line x1="200" y1="130" x2="328" y2="38" />
                <line x1="200" y1="130" x2="54" y2="130" />
                <line x1="200" y1="130" x2="346" y2="130" />
                <line x1="200" y1="130" x2="72" y2="222" />
                <line x1="200" y1="130" x2="328" y2="222" />
              </g>
              <circle
                cx="200"
                cy="130"
                r="72"
                stroke="#0891b2"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <circle
                cx="200"
                cy="130"
                r="112"
                stroke="#0f766e"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            </svg>

            {/* Center PG Owner Hub */}
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 z-10 flex h-[94px] w-[94px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-teal-500/30 bg-gradient-to-br from-teal-700 to-cyan-700 text-white shadow-[0_14px_30px_rgba(15,118,110,0.3)]"
            >
              <Building2 className="h-6 w-6" />
              <span className="mt-1 text-center text-[10px] font-semibold leading-tight tracking-wide">
                PG Owner
                <br />
                Hub
              </span>
            </motion.div>

            {/* Orbiting Category Cards */}
            {VENDOR_NODES.map((node, i) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.label}
                  animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                  transition={{
                    duration: 3.8 + (i % 3) * 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${node.pos} z-10 flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-[0_8px_20px_rgba(15,23,42,0.07)] backdrop-blur-sm`}
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span className="whitespace-nowrap text-xs font-semibold text-slate-800">
                    {node.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Lower feature strip */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center rounded-xl border border-slate-200/75 bg-slate-50/80 px-2 py-2 text-center">
            <BadgeCheck className="h-4 w-4 text-teal-700" />
            <span className="mt-1 text-[10px] font-semibold text-slate-800 sm:text-[11px]">
              Verified Directory
            </span>
          </div>
          <div className="flex flex-col items-center rounded-xl border border-slate-200/75 bg-slate-50/80 px-2 py-2 text-center">
            <Star className="h-4 w-4 text-amber-500" />
            <span className="mt-1 text-[10px] font-semibold text-slate-800 sm:text-[11px]">
              Ratings &amp; Reviews
            </span>
          </div>
          <div className="flex flex-col items-center rounded-xl border border-slate-200/75 bg-slate-50/80 px-2 py-2 text-center">
            <BellRing className="h-4 w-4 text-cyan-700" />
            <span className="mt-1 text-[10px] font-semibold text-slate-800 sm:text-[11px]">
              Service Reminders
            </span>
          </div>
        </div>

        <p className="mt-2.5 text-center text-[10px] font-medium text-slate-400">
          Illustrative partner network — no live vendor assignments or payments.
        </p>
      </div>
    </div>
  );
}
