"use client";

import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  BellRing,
  FileText,
  History,
  Landmark,
  Sparkles,
  Wallet2,
} from "lucide-react";
import { motion } from "motion/react";
import { WALLET_CAPABILITIES } from "../data/wallet-capabilities";
import type { WalletIconName } from "../types";
import { WalletMockup } from "./wallet-mockup";

function WalletIcon({ name }: { name: WalletIconName }) {
  const cls = "h-5 w-5 text-teal-700 transition-colors group-hover:text-white";
  switch (name) {
    case "wallet":
      return <Wallet2 className={cls} />;
    case "arrowDownLeft":
      return <ArrowDownLeft className={cls} />;
    case "arrowUpRight":
      return <ArrowUpRight className={cls} />;
    case "activity":
      return <Activity className={cls} />;
    case "history":
      return <History className={cls} />;
    case "landmark":
      return <Landmark className={cls} />;
    case "fileText":
      return <FileText className={cls} />;
    case "bell":
      return <BellRing className={cls} />;
  }
}

export function SmartWalletSection() {
  const loopCapabilities = [...WALLET_CAPABILITIES, ...WALLET_CAPABILITIES];

  return (
    <section
      id="wallet"
      className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-white via-[#f2f6f9] to-[#e9f0f4] py-20 text-slate-900 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[-10%] h-[380px] w-[380px] rounded-full bg-teal-200/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[-8%] h-[360px] w-[360px] rounded-full bg-cyan-200/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800">
            <Sparkles className="h-3.5 w-3.5 text-teal-700" />
            <span>Smart Wallet Ecosystem</span>
          </div>

          <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
            Payments Made Simpler with{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              Smart Wallet
            </span>
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            A connected wallet experience designed to simplify PG collections,
            payments, transactions and financial management.
          </p>
        </motion.div>

        {/* Central Floating Smart Wallet Interface Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <WalletMockup />
        </motion.div>

        {/* Unified Compact Rounded Feature Carousel (Right -> Left Infinite Loop) */}
        <div className="wallet-carousel relative mt-12 overflow-hidden rounded-3xl border border-slate-200/85 bg-white/92 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:mt-14 sm:p-5">
          {/* Soft Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-16"
          />

          <div className="wallet-marquee-track flex w-max items-stretch gap-4 px-2 py-1 sm:gap-5 sm:px-2.5">
            {loopCapabilities.map((cap, idx) => (
              <div
                key={`${cap.id}-${idx}`}
                className="group flex w-[250px] shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/75 p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)] sm:w-[275px] lg:w-[290px]"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 transition-colors duration-300 group-hover:border-teal-700 group-hover:bg-teal-700">
                  <WalletIcon name={cap.iconName} />
                </div>
                <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {cap.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
