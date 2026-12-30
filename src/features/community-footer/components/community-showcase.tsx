"use client";

import Image from "next/image";
import { Award, CalendarDays, Users } from "lucide-react";
import { motion } from "motion/react";
import { COMMUNITY_ITEMS } from "../data/community-data";
import { CommunityIcon } from "./community-icon";

export function CommunityShowcase() {
  return (
    <div id="community" className="scroll-mt-20">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy Left */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800 shadow-sm">
            <Users className="h-3.5 w-3.5 text-teal-700" />
            <span>PG Owner Community &amp; Association</span>
          </span>

          <h2 className="mt-3.5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
            Together, We Build a Stronger{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              PG Community.
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Kings &amp; Queens connects PG owners through association support,
            professional networks, knowledge sharing and community initiatives.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {COMMUNITY_ITEMS.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/88 p-3 shadow-[0_3px_12px_rgba(15,23,42,0.03)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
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

        {/* Visual Right: Layered Community Photo Stack + Floating Event Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px] py-2 lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-[2rem] bg-gradient-to-tr from-teal-200/35 via-cyan-100/25 to-emerald-100/30 blur-2xl"
          />

          <div className="relative rounded-[1.8rem] border border-slate-200/90 bg-white/95 p-3 shadow-[0_24px_54px_rgba(15,23,42,0.1)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] bg-slate-100">
              <Image
                src="/images/owners/owner-showcase.jpg"
                alt="PG owner community collaboration and association network"
                fill
                sizes="(max-width: 640px) 92vw, 500px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                <div>
                  <p className="text-[11px] font-medium text-teal-200">
                    Association Network
                  </p>
                  <p className="text-sm font-semibold sm:text-base">
                    Owners Meeting &amp; Collaboration
                  </p>
                </div>
                <span className="rounded-full border border-white/30 bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
                  Community
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-2.5">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                  <Image
                    src="/images/pgs/pg-2.jpg"
                    alt="Knowledge sharing venue preview"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900">
                    Knowledge Sessions
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Shared PG best practices
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-teal-200/70 bg-teal-50/65 p-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900">
                    Events &amp; Awards
                  </p>
                  <p className="text-[10px] text-teal-700/80">
                    Recognition &amp; milestones
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-2 -right-2 hidden items-center gap-2 rounded-2xl border border-white/85 bg-white/95 px-3 py-2 shadow-[0_14px_30px_rgba(15,23,42,0.12)] sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <CalendarDays className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold leading-tight text-slate-900">
                Owner Meetups
              </p>
              <p className="text-[10px] text-slate-500">Association updates</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
