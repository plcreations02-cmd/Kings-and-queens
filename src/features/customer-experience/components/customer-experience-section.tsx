"use client";

import {
  BellRing,
  CalendarCheck2,
  CheckCircle2,
  CreditCard,
  Headphones,
  MessageSquareMore,
  ReceiptText,
  Sparkles,
  Users2,
  Wallet2,
} from "lucide-react";
import { motion } from "motion/react";
import { CUSTOMER_BENEFITS } from "../data/customer-benefits";
import type { CustomerIconName } from "../types";
import { CustomerPhoneMockup } from "./phone-mockup";

function BenefitIcon({ name }: { name: CustomerIconName }) {
  const cls = "h-5 w-5 text-teal-700 transition-colors group-hover:text-white";
  switch (name) {
    case "calendar":
      return <CalendarCheck2 className={cls} />;
    case "creditCard":
      return <CreditCard className={cls} />;
    case "wallet":
      return <Wallet2 className={cls} />;
    case "receipt":
      return <ReceiptText className={cls} />;
    case "message":
      return <MessageSquareMore className={cls} />;
    case "users":
      return <Users2 className={cls} />;
    case "bell":
      return <BellRing className={cls} />;
    case "headphones":
      return <Headphones className={cls} />;
  }
}

const KEY_HIGHLIGHTS = [
  "Unified booking, rent reminders, and digital receipts",
  "Dedicated customer wallet for clear balance visibility",
  "Community chat, group notices, and timely announcements",
  "Streamlined resident support right from your smartphone",
];

export function CustomerExperienceSection() {
  const loopBenefits = [...CUSTOMER_BENEFITS, ...CUSTOMER_BENEFITS];

  return (
    <section
      id="customer"
      className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-[#eaf1f5] via-[#f5f8fa] to-white py-20 text-slate-900 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-[-8%] h-[380px] w-[380px] rounded-full bg-cyan-200/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-10 h-[360px] w-[360px] rounded-full bg-teal-200/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Balanced Two-Column Composition (Visual Rhythm Flipped vs Section 3) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Phone Mockup Column (Left on Desktop, Below Text on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <CustomerPhoneMockup />
          </motion.div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 max-w-xl lg:order-2"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-800">
              <Sparkles className="h-3.5 w-3.5 text-teal-700" />
              <span>Customer App Experience</span>
            </div>

            <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
              Everything You Need for{" "}
              <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
                Better PG Living
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[1.06rem]">
              Experience convenient PG living with connected services, simple
              payments, community interaction and important updates in one
              place.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {KEY_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 inline-flex items-center rounded-full border border-slate-200 bg-white/85 px-3 py-1 text-[11px] font-medium text-slate-500">
              Promotional concept preview — app features shown are illustrative
            </p>
          </motion.div>
        </div>

        {/* Single Compact Feature Showcase Container (Seamless Left -> Right Carousel) */}
        <div className="customer-carousel relative mt-14 overflow-hidden rounded-3xl border border-slate-200/85 bg-white/92 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:mt-16 sm:p-5">
          {/* Soft Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white/95 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/95 to-transparent sm:w-16"
          />

          <div className="customer-marquee-track flex w-max items-stretch gap-4 px-2 py-1 sm:gap-5 sm:px-2.5">
            {loopBenefits.map((benefit, idx) => (
              <div
                key={`${benefit.id}-${idx}`}
                className="group flex w-[250px] shrink-0 flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/75 p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)] sm:w-[275px] lg:w-[290px]"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-700/15 bg-teal-50 transition-colors duration-300 group-hover:border-teal-700 group-hover:bg-teal-700">
                  <BenefitIcon name={benefit.iconName} />
                </div>
                <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {benefit.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
