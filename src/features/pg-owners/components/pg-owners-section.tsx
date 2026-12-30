"use client";

import Image from "next/image";
import {
  ArrowDownRight,
  BarChart3,
  BedDouble,
  BellRing,
  Building2,
  CalendarCheck2,
  MessageSquareMore,
  ShieldCheck,
  Sparkles,
  Users2,
  Wallet2,
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { OWNER_CAPABILITIES } from "../data/owner-capabilities";
import type { OwnerIconName } from "../types";

function CapabilityIcon({ name }: { name: OwnerIconName }) {
  const cls = "h-5 w-5 text-teal-700 transition-colors group-hover:text-white";
  switch (name) {
    case "bed":
      return <BedDouble className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "calendar":
      return <CalendarCheck2 className={cls} />;
    case "wallet":
      return <Wallet2 className={cls} />;
    case "chart":
      return <BarChart3 className={cls} />;
    case "message":
      return <MessageSquareMore className={cls} />;
    case "users":
      return <Users2 className={cls} />;
    case "bell":
      return <BellRing className={cls} />;
  }
}

export function PgOwnersSection() {
  return (
    <section
      id="owners"
      className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-white via-[#f3f7fa] to-[#eaf1f5] py-20 text-slate-900 sm:py-24 lg:py-28"
    >
      {/* Subtle soft architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-teal-300/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[360px] w-[360px] rounded-full bg-cyan-200/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Two-Column Marketing Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Headline, Description, CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800">
              <Sparkles className="h-3.5 w-3.5 text-teal-700" />
              <span>For PG Owners &amp; Operators</span>
            </div>

            <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
              Manage Your PG Business{" "}
              <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
                Smarter
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[1.06rem]">
              One connected platform to manage your PG operations, communicate
              with residents and grow your accommodation business.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                type="button"
                size="lg"
                onClick={() => {
                  document
                    .getElementById("owner-capabilities")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="h-12 rounded-full bg-slate-900 px-7 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(15,23,42,0.18)] transition-all hover:bg-teal-800"
              >
                Explore PG Owner Benefits
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Layered Realistic Owner + PG Building Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            {/* Main Owner Showcase Photograph */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/90 bg-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
              <Image
                src="/images/owners/owner-showcase.jpg"
                alt="PG owner collaborating with a laptop in a bright modern workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
              />
            </div>

            {/* Layered Boutique PG Building Photo Inset */}
            <div className="relative -mt-12 ml-auto mr-3 w-44 overflow-hidden rounded-2xl border-4 border-white bg-slate-200 shadow-[0_16px_38px_rgba(15,23,42,0.18)] sm:-mt-16 sm:mr-6 sm:w-56">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/pgs/pg-6.jpg"
                  alt="Modern boutique PG accommodation building exterior"
                  fill
                  sizes="(max-width: 640px) 176px, 224px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Subtle Floating Capability Highlight Pill (no fake data) */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-2xl border border-white/80 bg-white/88 px-3.5 py-2 shadow-lg backdrop-blur-md sm:top-6 sm:left-6">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-700 text-white">
                <Building2 className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-[11px] font-semibold leading-tight text-slate-900">
                  Connected Operations
                </p>
                <p className="text-[10px] text-slate-500">
                  Properties · Residents · Alerts
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ONE Large Rounded Feature-Showcase Container (Right -> Left Infinite Carousel) */}
        <div
          id="owner-capabilities"
          className="owner-carousel relative mt-14 scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/85 bg-white/90 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:mt-16 sm:p-5"
        >
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-16"
          />

          <div className="owner-marquee-track flex w-max items-stretch gap-4 px-2 py-1 sm:gap-5 sm:px-2.5">
            {[...OWNER_CAPABILITIES, ...OWNER_CAPABILITIES].map((cap, idx) => (
              <div
                key={`${cap.id}-${idx}`}
                className="group flex w-[250px] shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/75 p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)] sm:w-[275px] lg:w-[290px]"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 transition-colors duration-300 group-hover:border-teal-700 group-hover:bg-teal-700">
                  <CapabilityIcon name={cap.iconName} />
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
