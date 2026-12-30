"use client";

import {
  CalendarCheck2,
  MessageSquareText,
  ShieldCheck,
  UserRound,
  Wallet2,
} from "lucide-react";
import { motion } from "motion/react";

const ROLE_SLOTS = [
  { role: "Property Operations", tag: "Assigned", tone: "bg-teal-50 text-teal-700 border-teal-200/70" },
  { role: "Front Desk Support", tag: "Shift Slot", tone: "bg-cyan-50 text-cyan-700 border-cyan-200/70" },
  { role: "Facility Maintenance", tag: "Active Role", tone: "bg-slate-100 text-slate-700 border-slate-200/80" },
] as const;

const WEEK_SLOTS = ["M", "T", "W", "T", "F", "S", "S"] as const;

export function EmployeeVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[490px] py-2 sm:py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[2rem] bg-gradient-to-tr from-cyan-200/35 via-teal-100/25 to-slate-200/35 blur-2xl"
      />

      {/* Back depth card */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-6 bottom-6 hidden rounded-[1.75rem] border border-cyan-200/60 bg-gradient-to-br from-cyan-50/70 to-white/60 sm:block"
        style={{ transform: "rotate(2.2deg)" }}
      />

      {/* Main glass panel */}
      <div className="relative rounded-[1.6rem] border border-slate-200/90 bg-white/95 p-4 shadow-[0_22px_50px_rgba(15,23,42,0.1)] backdrop-blur-md sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-cyan-700 text-white shadow-sm">
              <UserRound className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                Staff Workspace Layout
              </p>
              <p className="text-[11px] text-slate-500">
                Directory, roles &amp; attendance
              </p>
            </div>
          </div>
          <span className="rounded-full border border-teal-200/70 bg-teal-50 px-2.5 py-0.5 text-[10px] font-semibold text-teal-700">
            Team Hub
          </span>
        </div>

        {/* Generic Role Directory Slots (no real/invented personal info) */}
        <div className="mt-3.5 space-y-2.5">
          {ROLE_SLOTS.map((slot, index) => (
            <div
              key={slot.role}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/75 bg-slate-50/75 px-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white bg-gradient-to-br from-slate-200 to-slate-100 text-slate-500 shadow-inner">
                  <UserRound className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900">
                    {slot.role}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">
                    Role profile slot {index + 1}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${slot.tone}`}
              >
                {slot.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Attendance Rhythm Strip */}
        <div className="mt-3.5 rounded-xl border border-slate-200/80 bg-gradient-to-r from-teal-50/60 via-white to-cyan-50/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <CalendarCheck2 className="h-3.5 w-3.5 text-teal-700" />
              <span>Attendance Pattern</span>
            </div>
            <span className="text-[10px] font-medium text-slate-400">
              Illustrative
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 gap-1.5">
            {WEEK_SLOTS.map((day, i) => (
              <div
                key={`${day}-${i}`}
                className="flex flex-col items-center gap-1 rounded-lg border border-white bg-white/90 py-1.5 shadow-sm"
              >
                <span className="text-[10px] font-semibold text-slate-500">
                  {day}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    i === 6 ? "bg-slate-300" : "bg-teal-500"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Compact Payroll + Comms Footer */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200/75 bg-white p-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Wallet2 className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-slate-900">
                Payroll Structure
              </p>
              <p className="truncate text-[10px] text-slate-500">
                Organized cycles
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200/75 bg-white p-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
              <MessageSquareText className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-slate-900">
                Team Updates
              </p>
              <p className="truncate text-[10px] text-slate-500">
                Shift coordination
              </p>
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-center text-[10px] font-medium text-slate-400">
          Illustrative UI preview — no real employee data or payroll processing.
        </p>
      </div>

      {/* Floating role permissions chip */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-2 -left-2 hidden items-center gap-2 rounded-2xl border border-white/85 bg-white/95 px-3 py-2 shadow-[0_14px_30px_rgba(15,23,42,0.12)] backdrop-blur-md sm:flex"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
          <ShieldCheck className="h-3.5 w-3.5" />
        </div>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            Role Access
          </p>
          <p className="text-[10px] text-slate-500">Clear responsibilities</p>
        </div>
      </motion.div>
    </div>
  );
}
