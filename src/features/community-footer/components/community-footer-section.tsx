"use client";

import { CommunityShowcase } from "./community-showcase";
import { FinalCtaContact } from "./final-cta-contact";
import { LifestyleShowcase } from "./lifestyle-showcase";
import { MembershipSection } from "./membership-section";
import { SiteFooter } from "./site-footer";
import { WelfareCarousel } from "./welfare-carousel";

export function CommunityFooterSection() {
  return (
    <>
      <section className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-b from-[#eaf1f5] via-[#f4f8fa] to-white py-20 text-slate-900 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-28 left-[-10%] h-[420px] w-[420px] rounded-full bg-teal-200/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-10%] bottom-60 h-[400px] w-[400px] rounded-full bg-cyan-200/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-5 sm:space-y-20 sm:px-8 lg:px-10">
          <CommunityShowcase />
          <WelfareCarousel />
          <LifestyleShowcase />
          <MembershipSection />
          <FinalCtaContact />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
