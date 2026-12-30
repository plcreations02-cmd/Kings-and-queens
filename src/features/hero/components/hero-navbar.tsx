"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_NAV_ITEMS } from "../data/hero-data";

export function HeroNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:h-24 sm:px-8 lg:px-10">
        <div className="relative flex h-[72px] w-full items-center justify-between rounded-full border border-white/70 bg-white/88 px-3.5 shadow-[0_10px_34px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:h-[82px] sm:px-5">
          <a
            href="#home"
            aria-label="Kings & Queens Home"
            className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200/85 bg-white p-1.5 shadow-[0_6px_22px_rgba(15,23,42,0.14)] transition-transform hover:scale-105 sm:h-[72px] sm:w-[72px] sm:p-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kq-logo.png"
              alt="Kings & Queens"
              width={1248}
              height={832}
              decoding="async"
              className="h-full w-full object-contain"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {HERO_NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium tracking-wide text-slate-700 transition-colors hover:text-teal-700 lg:text-[13px]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              asChild
              size="sm"
              className="h-8 rounded-full bg-slate-900 px-4 text-xs font-medium text-white hover:bg-teal-800"
            >
              <a href="#explore">Explore PGs</a>
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/15 bg-white/70 text-slate-800 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-5 mt-2 rounded-2xl border border-white/70 bg-white/92 p-4 shadow-xl backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {HERO_NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-teal-50 hover:text-teal-800"
              >
                {item.label}
              </a>
            ))}
            <Button
              asChild
              size="sm"
              className="mt-1 h-9 rounded-full bg-slate-900 text-white hover:bg-teal-800"
            >
              <a href="#explore" onClick={() => setMobileOpen(false)}>
                Explore PGs
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
