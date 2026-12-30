"use client";

import Image from "next/image";
import { Dumbbell, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { LIFESTYLE_ITEMS } from "../data/community-data";
import { CommunityIcon } from "./community-icon";

export function LifestyleShowcase() {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Visual Left: Varied Photo Collage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative order-2 mx-auto w-full max-w-[520px] lg:order-1 lg:col-span-6"
      >
        <div className="grid grid-cols-12 gap-3 rounded-[1.8rem] border border-slate-200/90 bg-white/95 p-3 shadow-[0_22px_50px_rgba(15,23,42,0.09)]">
          <div className="relative col-span-7 aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src="/images/pgs/pg-4.jpg"
              alt="Modern PG common lounge and lifestyle space"
              fill
              sizes="(max-width: 640px) 58vw, 300px"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-5 aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src="/images/pgs/pg-5.jpg"
              alt="Wellness and relaxation living corner"
              fill
              sizes="(max-width: 640px) 38vw, 210px"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-12 aspect-[16/7] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src="/images/pgs/pg-6.jpg"
              alt="Community living amenities and refreshments space"
              fill
              sizes="(max-width: 640px) 92vw, 490px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-900/15 to-transparent" />
            <div className="absolute bottom-3 left-3 text-white">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-teal-200">
                Lifestyle &amp; Wellness
              </p>
              <p className="text-sm font-semibold">
                Active Spaces, Entertainment &amp; Community
              </p>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-3 -right-2 hidden items-center gap-2 rounded-2xl border border-white/85 bg-white/95 px-3 py-2 shadow-[0_14px_30px_rgba(15,23,42,0.12)] sm:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            <Dumbbell className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold leading-tight text-slate-900">
              Gym &amp; Wellness
            </p>
            <p className="text-[10px] text-slate-500">Balanced daily living</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Copy Right */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="order-1 lg:order-2 lg:col-span-6"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-800">
          <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
          <span>Lifestyle, Entertainment &amp; Wellness</span>
        </span>

        <h2 className="mt-3.5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
          Better Living.{" "}
          <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
            Better Community.
          </span>
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Thoughtful lifestyle touches, fitness options, curated updates and
          community activities that elevate everyday PG living.
        </p>

        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {LIFESTYLE_ITEMS.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 p-3 shadow-[0_3px_12px_rgba(15,23,42,0.03)]"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <CommunityIcon name={item.iconName} className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold leading-snug text-slate-900 sm:text-[13px]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
