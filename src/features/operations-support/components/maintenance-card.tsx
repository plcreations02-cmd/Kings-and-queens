"use client";

import { CheckCircle2, Droplets, Sparkles, Wrench, Zap } from "lucide-react";
import { motion } from "motion/react";
import { MAINTENANCE_ITEMS } from "../data/operations-data";
import { OperationsIcon } from "./operations-icon";

const SERVICE_BADGES = [
  { label: "Electrical", icon: Zap, tone: "bg-amber-50 text-amber-700 border-amber-200/70" },
  { label: "Plumbing", icon: Droplets, tone: "bg-sky-50 text-sky-700 border-sky-200/70" },
  { label: "Housekeeping", icon: Sparkles, tone: "bg-teal-50 text-teal-700 border-teal-200/70" },
  { label: "Repairs", icon: Wrench, tone: "bg-slate-100 text-slate-700 border-slate-200/80" },
] as const;

export function MaintenanceCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col rounded-[1.75rem] border border-slate-200/85 bg-white/92 p-5 shadow-[0_14px_38px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-teal-200/80 bg-teal-50 px-3 py-1 text-[11px] font-semibold text-teal-800">
          01 · Requirements &amp; Maintenance
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-500" />
          Live Flow
        </span>
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
        PG Requirements &amp; Maintenance
      </h3>

      {/* Maintenance Management Illustration */}
      <div className="mt-4 rounded-2xl border border-slate-200/75 bg-gradient-to-b from-slate-50 to-teal-50/35 p-3.5">
        <div className="grid grid-cols-2 gap-2">
          {SERVICE_BADGES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.label}
                animate={{ y: [0, idx % 2 === 0 ? -2.5 : 2.5, 0] }}
                transition={{
                  duration: 3.6 + idx * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center gap-2 rounded-xl border border-white/90 bg-white/95 px-2.5 py-2 shadow-[0_4px_12px_rgba(15,23,42,0.05)]"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border ${svc.tone}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="truncate text-[11px] font-semibold text-slate-800">
                  {svc.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Request-to-completion workflow strip */}
        <div className="mt-3 rounded-xl border border-slate-200/75 bg-white/95 px-3 py-2.5">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
            <span className="text-slate-800">Request Status</span>
            <span>Illustrative</span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-1.5 text-[10px] font-semibold">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
              Logged
            </span>
            <span className="h-px flex-1 bg-teal-200" />
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-teal-700">
              Assigned
            </span>
            <span className="h-px flex-1 bg-teal-300" />
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              Done
            </span>
          </div>
        </div>
      </div>

      {/* Capability List */}
      <ul className="mt-4 space-y-2">
        {MAINTENANCE_ITEMS.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <OperationsIcon name={item.iconName} className="h-3.5 w-3.5" />
            </span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
