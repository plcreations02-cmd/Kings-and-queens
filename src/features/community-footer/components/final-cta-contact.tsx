"use client";

import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const ENQUIRY_CHANNELS = [
  {
    title: "PG Owner Membership",
    detail: "Questions on onboarding, platform access, and association membership.",
    icon: Building2,
  },
  {
    title: "Customer Enquiries",
    detail: "General information on the Kings & Queens resident living experience.",
    icon: Users,
  },
  {
    title: "Association Support",
    detail: "Connect regarding owner meetups, welfare initiatives, and events.",
    icon: Mail,
  },
] as const;

export function FinalCtaContact() {
  return (
    <div id="contact" className="scroll-mt-20 space-y-8">
      {/* Final Join CVIRMS+ Call To Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-[#0b2e34] via-[#0f4c54] to-[#0c3940] px-6 py-12 text-center text-white shadow-[0_24px_64px_rgba(11,46,52,0.28)] sm:px-10 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-300/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-teal-300/30 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-100 backdrop-blur-sm">
            Join Kings &amp; Queens
          </span>

          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]">
            Be Part of the Future of PG Management.
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-teal-50/85 sm:text-base">
            Join the Kings &amp; Queens ecosystem and discover a connected
            community designed to support PG owners and improve the PG living
            experience.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#membership"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-teal-900 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-50 sm:text-sm"
            >
              <span>Become a PG Member</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#customer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 sm:text-sm"
            >
              <span>Explore Customer Experience</span>
            </a>
            <a
              href="#contact-details"
              className="inline-flex items-center gap-2 rounded-full border border-teal-300/40 px-5 py-2.5 text-xs font-semibold text-teal-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white sm:text-sm"
            >
              <span>Contact the Association</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Contact & Enquiry Area */}
      <div
        id="contact-details"
        className="rounded-[2rem] border border-slate-200/85 bg-white/95 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Contact Kings &amp; Queens
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              Enquiries &amp; Association Support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Reach out for PG owner membership details, general platform
              questions, or association support.
            </p>

            {/* Honest Placeholders — zero fabricated contact info */}
            <div className="mt-5 space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-3.5 py-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-700" />
                <span>[Official Association Email — To Be Confirmed]</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-3.5 py-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                <span>[Official Contact Number — To Be Confirmed]</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-3.5 py-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
                <span>[Registered Office Address — To Be Confirmed]</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {ENQUIRY_CHANNELS.map((ch) => {
              const Icon = ch.icon;
              return (
                <div
                  key={ch.title}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50/80 to-white p-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h4 className="mt-3 text-sm font-semibold text-slate-900">
                    {ch.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {ch.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
