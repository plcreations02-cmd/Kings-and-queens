"use client";

import {
  ArrowRight,
  Carrot,
  Milk,
  PackageCheck,
  ShoppingBasket,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { PROCUREMENT_ITEMS } from "../data/operations-data";
import { OperationsIcon } from "./operations-icon";

const SUPPLY_ITEMS = [
  { label: "Groceries", icon: ShoppingBasket, tone: "bg-teal-50 text-teal-700" },
  { label: "Milk & Dairy", icon: Milk, tone: "bg-cyan-50 text-cyan-700" },
  { label: "Produce", icon: Carrot, tone: "bg-emerald-50 text-emerald-700" },
  { label: "Essentials", icon: PackageCheck, tone: "bg-slate-100 text-slate-700" },
] as const;

export function ProcurementCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-full flex-col rounded-[1.75rem] border border-teal-300/65 bg-gradient-to-b from-white via-white to-teal-50/40 p-5 shadow-[0_20px_48px_rgba(15,118,110,0.1)] backdrop-blur-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-cyan-200/80 bg-cyan-50 px-3 py-1 text-[11px] font-semibold text-cyan-800">
          02 · Daily Procurement
        </span>
        <span className="rounded-full bg-teal-700 px-2.5 py-0.5 text-[10px] font-semibold text-white">
          Core Flow
        </span>
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
        Daily Supply &amp; Procurement
      </h3>

      {/* Central Procurement Flow Illustration */}
      <div className="mt-4 rounded-2xl border border-teal-200/60 bg-gradient-to-b from-cyan-50/50 via-white to-teal-50/55 p-3.5">
        <div className="grid grid-cols-2 gap-2">
          {SUPPLY_ITEMS.map((sup, idx) => {
            const Icon = sup.icon;
            return (
              <motion.div
                key={sup.label}
                animate={{ y: [0, idx % 2 === 0 ? 2.5 : -2.5, 0] }}
                transition={{
                  duration: 3.9 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center gap-2 rounded-xl border border-slate-200/75 bg-white px-2.5 py-2 shadow-[0_4px_12px_rgba(15,23,42,0.04)]"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${sup.tone}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="truncate text-[11px] font-semibold text-slate-800">
                  {sup.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Procurement Pipeline Bar */}
        <div className="mt-3 overflow-hidden rounded-xl border border-teal-200/70 bg-gradient-to-r from-teal-700 to-cyan-700 px-3 py-2.5 text-white shadow-sm">
          <div className="flex items-center justify-between gap-1.5 text-[10px] font-semibold">
            <span className="truncate">Daily Need</span>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowRight className="h-3.5 w-3.5 text-teal-200" />
            </motion.span>
            <span className="truncate">Supplier</span>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{
                duration: 1.8,
                delay: 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowRight className="h-3.5 w-3.5 text-teal-200" />
            </motion.span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <Truck className="h-3.5 w-3.5 text-teal-200" />
              Delivery
            </span>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/20">
            <motion.div
              animate={{ x: ["-60%", "140%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-1/3 rounded-full bg-teal-200/90"
            />
          </div>
        </div>
      </div>

      {/* Capability List */}
      <ul className="mt-4 space-y-2">
        {PROCUREMENT_ITEMS.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
              <OperationsIcon name={item.iconName} className="h-3.5 w-3.5" />
            </span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
