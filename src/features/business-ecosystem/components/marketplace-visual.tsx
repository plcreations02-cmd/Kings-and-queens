"use client";

import Image from "next/image";
import { ArrowLeftRight, Armchair, BedDouble, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export function MarketplaceVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[490px] py-2 sm:py-4">
      {/* Soft atmospheric halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[2rem] bg-gradient-to-tr from-teal-200/40 via-cyan-100/25 to-emerald-100/35 blur-2xl"
      />

      {/* Back depth card */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-6 bottom-6 hidden rounded-[1.75rem] border border-teal-200/60 bg-gradient-to-br from-teal-50/75 to-white/60 sm:block"
        style={{ transform: "rotate(-2.5deg)" }}
      />

      {/* Primary property showcase card */}
      <div className="relative overflow-hidden rounded-[1.6rem] border border-slate-200/90 bg-white/95 p-3 shadow-[0_22px_50px_rgba(15,23,42,0.1)] backdrop-blur-md">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.15rem] bg-slate-100">
          <Image
            src="/images/pgs/pg-3.jpg"
            alt="Modern PG accommodation showcase in the Kings & Queens Owner Marketplace"
            fill
            sizes="(max-width: 640px) 92vw, 460px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent" />

          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-950/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
            <span>PG Property Showcase</span>
          </div>

          <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2 text-white">
            <div>
              <p className="text-[11px] font-medium text-teal-200">
                Owner Marketplace
              </p>
              <p className="text-sm font-semibold leading-tight sm:text-base">
                Buy, Sell &amp; Expand Properties
              </p>
            </div>
            <motion.div
              animate={{ x: [0, 3, 0, -3, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/20 backdrop-blur-md"
            >
              <ArrowLeftRight className="h-4 w-4 text-white" />
            </motion.div>
          </div>
        </div>

        {/* Lower mini resource cards */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-2.5">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-slate-200">
              <Image
                src="/images/pgs/pg-1.jpg"
                alt="Furnished room and bed setup"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                Room &amp; Bed Setups
              </p>
              <p className="truncate text-[11px] text-slate-500">
                Capacity listings
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-teal-200/70 bg-teal-50/60 p-2.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm">
              <Armchair className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                Furniture &amp; Gear
              </p>
              <p className="truncate text-[11px] text-teal-700/80">
                Owner-to-owner trade
              </p>
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-center text-[10px] font-medium text-slate-400">
          Illustrative marketplace preview — no live listings or transactions.
        </p>
      </div>

      {/* Floating top-right chip */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-2 -right-2 hidden items-center gap-2 rounded-2xl border border-white/85 bg-white/95 px-3 py-2 shadow-[0_14px_30px_rgba(15,23,42,0.12)] backdrop-blur-md sm:flex"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
          <TrendingUp className="h-3.5 w-3.5" />
        </div>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            Expansion Hub
          </p>
          <p className="text-[10px] text-slate-500">Growth opportunities</p>
        </div>
      </motion.div>

      {/* Floating bottom-left chip */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-3 -left-2 hidden items-center gap-2 rounded-2xl border border-white/85 bg-white/95 px-3 py-2 shadow-[0_14px_30px_rgba(15,23,42,0.12)] backdrop-blur-md sm:flex"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
          <BedDouble className="h-3.5 w-3.5" />
        </div>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">
            PG Equipment
          </p>
          <p className="text-[10px] text-slate-500">Appliances &amp; assets</p>
        </div>
      </motion.div>
    </div>
  );
}
