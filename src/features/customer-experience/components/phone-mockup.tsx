"use client";

import {
  BellRing,
  CalendarCheck2,
  CreditCard,
  Headphones,
  MessageSquareMore,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users2,
  Wallet2,
} from "lucide-react";
import { motion } from "motion/react";

/**
 * Promotional smartphone mockup showcasing the CVIRMS+ Customer App concept.
 * Contains illustrative interface blocks only — zero fake customer names,
 * phone numbers, booking records, or payment amounts.
 */
export function CustomerPhoneMockup() {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center py-6 sm:max-w-[440px]">
      {/* Soft atmospheric halo behind smartphone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-teal-300/25 via-cyan-200/25 to-slate-200/30 blur-3xl"
      />

      {/* Left floating UI pill */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[16%] -left-2 z-20 hidden rounded-2xl border border-white/85 bg-white/92 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-md sm:flex sm:items-center sm:gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <ReceiptText className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            Digital Receipts
          </p>
          <p className="text-[10px] text-slate-500">Organized records</p>
        </div>
      </motion.div>

      {/* Right floating UI pill */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="absolute right-[-10px] bottom-[18%] z-20 hidden rounded-2xl border border-white/85 bg-white/92 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(15,23,42,0.12)] backdrop-blur-md sm:flex sm:items-center sm:gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-50 text-teal-700">
          <MessageSquareMore className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            Community Chat
          </p>
          <p className="text-[10px] text-slate-500">Connected living</p>
        </div>
      </motion.div>

      {/* Smartphone Hardware Frame */}
      <div className="relative z-10 w-[268px] rounded-[2.6rem] border-[6px] border-slate-900 bg-slate-900 p-1.5 shadow-[0_28px_70px_rgba(15,23,42,0.22)] sm:w-[292px]">
        {/* Dynamic Island Notch */}
        <div className="mx-auto mt-1.5 mb-2 h-5 w-20 rounded-full bg-slate-950" />

        {/* Screen Surface */}
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#f3f8fb] via-white to-[#edf4f7] p-4 text-slate-900">
          {/* App Top Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-700 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-slate-900">
                Kings &amp; Queens
              </span>
            </div>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700">
              <BellRing className="h-3.5 w-3.5" />
            </span>
          </div>

          {/* Promotional Stay Summary Card (No Fake Data) */}
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d323f] to-teal-900 p-3.5 text-white shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium tracking-wider text-cyan-200/90 uppercase">
                Resident Hub
              </span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-medium text-cyan-100">
                Mockup
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold">
              Your PG Stay, Connected
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-200/85">
              Access stay updates, receipts, wallet tools and support in one view.
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-teal-400/75" />
              <span className="h-1.5 w-8 rounded-full bg-white/25" />
            </div>
          </div>

          {/* Quick Services Grid */}
          <p className="mt-4 mb-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            Quick Services
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Booking", icon: CalendarCheck2 },
              { label: "Payments", icon: CreditCard },
              { label: "Wallet", icon: Wallet2 },
              { label: "Receipts", icon: ReceiptText },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2.5 py-2 shadow-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11px] font-medium text-slate-800">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Community & Support Preview Strips */}
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-teal-700">
                <Users2 className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-900">
                  Community &amp; Groups
                </p>
                <p className="truncate text-[10px] text-slate-500">
                  Announcements &amp; shared updates
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <Headphones className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-900">
                  Resident Support
                </p>
                <p className="truncate text-[10px] text-slate-500">
                  Simple request &amp; issue tracking
                </p>
              </div>
            </div>
          </div>

          {/* Mockup Notice Footer */}
          <div className="mt-3.5 flex items-center justify-center gap-1 text-[9px] font-medium text-slate-400">
            <ShieldCheck className="h-3 w-3 text-teal-600" />
            <span>Illustrative Promotional App Mockup</span>
          </div>
        </div>
      </div>
    </div>
  );
}
