"use client";

import { Armchair, Building2, Hammer, ShieldCheck, Wallet2 } from "lucide-react";
import { motion } from "motion/react";
import { FINANCE_ITEMS } from "../data/operations-data";
import { OperationsIcon } from "./operations-icon";

const FINANCE_TILES = [
  { label: "Property", sub: "Purchase assistance", icon: Building2 },
  { label: "Renovation", sub: "Upgrade financing", icon: Hammer },
  { label: "Equipment", sub: "Furniture & setup", icon: Armchair },
  { label: "Operations", sub: "Expense support", icon: Wallet2 },
] as const;

export function FinanceCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col rounded-[1.75rem] border border-slate-200/85 bg-white/92 p-5 shadow-[0_14px_38px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
          03 · Financial Support
        </span>
        <ShieldCheck className="h-4 w-4 text-emerald-700" />
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
        Financial Support for Your PG Growth
      </h3>

      {/* Floating Loan-Category Visual Grid */}
      <div className="mt-4 rounded-2xl border border-slate-200/75 bg-gradient-to-b from-slate-50 to-emerald-50/35 p-3.5">
        <div className="grid grid-cols-2 gap-2">
          {FINANCE_TILES.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <motion.div
                key={tile.label}
                animate={{ y: [0, idx % 2 === 0 ? -2.5 : 2.5, 0] }}
                transition={{
                  duration: 4.1 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="rounded-xl border border-white/90 bg-white/95 p-2.5 shadow-[0_4px_12px_rgba(15,23,42,0.05)]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <p className="mt-1.5 text-[11px] font-semibold text-slate-900">
                  {tile.label}
                </p>
                <p className="truncate text-[10px] text-slate-500">{tile.sub}</p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-2.5 rounded-lg border border-emerald-200/60 bg-white/90 px-2.5 py-1.5 text-center text-[10px] font-medium leading-snug text-slate-500">
          Illustrative support categories only — no guaranteed loan approval,
          amounts, or interest rates.
        </p>
      </div>

      {/* Capability List */}
      <ul className="mt-4 space-y-2">
        {FINANCE_ITEMS.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <OperationsIcon name={item.iconName} className="h-3.5 w-3.5" />
            </span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
