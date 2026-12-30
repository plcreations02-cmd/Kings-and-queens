"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  Wallet2,
} from "lucide-react";
import { motion } from "motion/react";

/**
 * Large central promotional Smart Wallet interface mockup.
 * Contains clearly labeled illustrative UI blocks only — no real transactions,
 * fabricated payment amounts, customer names, or banking claims.
 */
export function WalletMockup() {
  return (
    <div className="relative mx-auto w-full max-w-4xl py-4">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 inset-y-4 rounded-full bg-gradient-to-r from-teal-300/20 via-cyan-200/25 to-slate-200/25 blur-3xl"
      />

      {/* Floating Notification Card — Top Left */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 -left-2 z-20 hidden rounded-2xl border border-white/85 bg-white/92 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-md lg:flex lg:items-center lg:gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <BellRing className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            Payment Alerts
          </p>
          <p className="text-[10px] text-slate-500">Timely status updates</p>
        </div>
      </motion.div>

      {/* Floating Statement Card — Bottom Right */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        className="absolute -right-2 bottom-2 z-20 hidden rounded-2xl border border-white/85 bg-white/92 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-md lg:flex lg:items-center lg:gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-50 text-teal-700">
          <FileSpreadsheet className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            Digital Statements
          </p>
          <p className="text-[10px] text-slate-500">Monthly summary ready</p>
        </div>
      </motion.div>

      {/* Main Glass-Layered Wallet Showcase Surface */}
      <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/85 bg-white/86 p-4 shadow-[0_24px_64px_rgba(15,23,42,0.1)] backdrop-blur-xl sm:p-6">
        {/* Top Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/75 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-teal-800 text-white shadow-sm">
              <Wallet2 className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Kings &amp; Queens Smart Wallet
              </p>
              <p className="text-[11px] text-slate-500">
                Connected PG Financial Overview
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/15 bg-teal-50/90 px-3 py-1 text-[11px] font-medium text-teal-800">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-700" />
            Illustrative Concept Mockup
          </span>
        </div>

        {/* Two-Column Internal Layout */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-[1.05fr_1fr]">
          {/* Left: Layered Digital Wallet Card + Financial Flow Indicators */}
          <div className="flex flex-col justify-between gap-4">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d3340] to-teal-900 p-5 text-white shadow-lg">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-cyan-200 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Unified Wallet Hub
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-cyan-100">
                  Preview
                </span>
              </div>

              <p className="mt-4 text-lg font-semibold tracking-tight">
                Collections &amp; Payouts in One Flow
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200/85">
                Designed to simplify rent collection tracking, vendor outflows,
                and monthly statement organization.
              </p>

              {/* Subtle Animated Flow Bar */}
              <div className="mt-5 flex items-center gap-2">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                  <motion.span
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                    className="block h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-teal-300 to-transparent"
                  />
                </span>
                <span className="text-[10px] font-medium text-cyan-200/90">
                  Flow Concept
                </span>
              </div>
            </div>

            {/* Incoming & Outgoing Payment Visual Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/65 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <ArrowDownLeft className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-semibold tracking-wide text-emerald-800 uppercase">
                    Incoming
                  </span>
                </div>
                <p className="mt-2.5 text-xs font-semibold text-slate-900">
                  Rent Collections
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Stay dues &amp; deposits
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/85 bg-slate-50/85 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-semibold tracking-wide text-slate-600 uppercase">
                    Outgoing
                  </span>
                </div>
                <p className="mt-2.5 text-xs font-semibold text-slate-900">
                  Vendor Payouts
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Utilities &amp; maintenance
                </p>
              </div>
            </div>
          </div>

          {/* Right: Abstract Illustrative Transaction History Panel (No Real Data/Amounts) */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wide text-slate-800 uppercase">
                Activity Layout
              </p>
              <span className="text-[10px] font-medium text-slate-500">
                Sample Structure
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  title: "Resident Stay Entry",
                  subtitle: "Incoming rent tracking slot",
                  status: "Recorded",
                  incoming: true,
                },
                {
                  title: "Utility Vendor Entry",
                  subtitle: "Outgoing service payout slot",
                  status: "Scheduled",
                  incoming: false,
                },
                {
                  title: "Withdrawal Request",
                  subtitle: "Structured payout tracking slot",
                  status: "Tracked",
                  incoming: false,
                },
                {
                  title: "Monthly Statement",
                  subtitle: "Consolidated summary slot",
                  status: "Ready",
                  incoming: true,
                },
              ].map((row) => (
                <div
                  key={row.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/95 px-3 py-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        row.incoming
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {row.incoming ? (
                        <ArrowDownLeft className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        {row.title}
                      </p>
                      <p className="truncate text-[10px] text-slate-500">
                        {row.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-800">
                    <CheckCircle2 className="h-3 w-3 text-teal-600" />
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-3 text-center text-[10px] text-slate-400">
              No real transactions, banking connections, or amounts shown.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
