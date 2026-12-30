"use client";

import {
  BedDouble,
  Building2,
  CalendarCheck2,
  KeyRound,
  Users2,
} from "lucide-react";
import { motion } from "motion/react";
import { HERO_FLOATING_CARDS } from "../data/hero-data";
import type { FloatingInfoCardData } from "../types";

function CardIcon({ name }: { name: FloatingInfoCardData["iconName"] }) {
  switch (name) {
    case "bed":
      return <BedDouble className="h-4 w-4 text-teal-700" />;
    case "calendar":
      return <CalendarCheck2 className="h-4 w-4 text-teal-700" />;
    case "users":
      return <Users2 className="h-4 w-4 text-teal-700" />;
    case "key":
      return <KeyRound className="h-4 w-4 text-teal-700" />;
    case "building":
      return <Building2 className="h-4 w-4 text-teal-700" />;
  }
}

const LIGHT_DESKTOP_POSITIONS = [
  "top-[44%] left-[2.5%]",
  "bottom-[15%] left-[2.5%]",
  "top-[44%] right-[2.5%]",
  "bottom-[15%] right-[2.5%]",
];

export function FloatingInfoCards({
  variant = "desktop",
}: {
  variant?: "desktop" | "mobile";
}) {
  const cards = HERO_FLOATING_CARDS.slice(0, 4);

  if (variant === "mobile") {
    return (
      <div
        aria-label="Illustrative PG highlights"
        className="relative z-20 mt-auto grid grid-cols-2 gap-2.5 lg:hidden"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="rounded-xl border border-white/65 bg-white/78 p-3 shadow-md backdrop-blur-lg"
          >
            <div className="mb-1 flex items-center gap-1.5">
              <CardIcon name={card.iconName} />
              <span className="truncate text-[10px] font-semibold text-slate-700">
                {card.title}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-900">{card.metric}</p>
            <p className="mt-0.5 truncate text-[10px] text-slate-600">
              {card.subtitle}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label="Illustrative PG highlights"
      className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
    >
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55 + index * 0.1 }}
          className={`hero-float-card pointer-events-auto absolute ${LIGHT_DESKTOP_POSITIONS[index] ?? ""}`}
        >
          <div className="w-48 rounded-2xl border border-white/70 bg-white/74 p-3 shadow-[0_12px_32px_rgba(15,23,42,0.14)] backdrop-blur-xl transition-colors hover:bg-white/88">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-700/10">
                <CardIcon name={card.iconName} />
              </span>
              <span className="rounded-full border border-slate-900/10 bg-slate-900/5 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                Sample
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-600">
              {card.title}
            </p>
            <p className="text-sm font-semibold text-slate-900">{card.metric}</p>
            <p className="mt-0.5 text-[10px] text-slate-500">{card.subtitle}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
