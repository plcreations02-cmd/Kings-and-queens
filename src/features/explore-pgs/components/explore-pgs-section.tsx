"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PG_CATEGORY_CHIPS, PG_SHOWCASE_IMAGES } from "../data/sample-pgs";

export function ExplorePgsSection() {
  // Duplicate sequence inside one flex track translating -50% -> 0%
  // for a seamless infinite left-to-right loop with zero jump or gap.
  const loopImages = [...PG_SHOWCASE_IMAGES, ...PG_SHOWCASE_IMAGES];

  return (
    <section
      id="explore"
      className="relative overflow-hidden bg-gradient-to-b from-[#f4f7fa] via-[#eef3f7] to-white py-10 text-slate-900 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Compact Heading & Category Chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Explore PGs
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Discover comfortable living spaces and modern PG accommodation with
            Kings &amp; Queens.
          </p>
        </motion.div>

        <div
          aria-label="Accommodation categories"
          className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          {PG_CATEGORY_CHIPS.map((label) => (
            <span
              key={label}
              className="rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-[0_1px_6px_rgba(15,23,42,0.04)]"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Single Compact Rounded Carousel Container (Left -> Right, Pauses on Hover) */}
        <div className="group relative mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 p-3 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-sm">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-14"
          />

          <div className="pg-marquee-track flex w-max items-center gap-3 px-1.5 sm:gap-4 sm:px-2">
            {loopImages.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="relative aspect-[16/10] w-[205px] shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-slate-200 shadow-sm transition-transform duration-500 hover:scale-[1.03] sm:w-[240px] lg:w-[268px]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 205px, (max-width: 1024px) 240px, 268px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
