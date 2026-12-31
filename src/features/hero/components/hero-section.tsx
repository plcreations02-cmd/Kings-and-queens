"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, Building2, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingInfoCards } from "./floating-info-cards";
import { HeroNavbar } from "./hero-navbar";
import { WebGLFallback } from "./webgl-fallback";

const HeroCanvas = dynamic(
  () => import("../scene/hero-canvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => <WebGLFallback />,
  },
);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [mountCanvas, setMountCanvas] = useState(false);

  // Defer heavy WebGL canvas mount until after first paint so headline, CTAs & LCP render immediately
  useEffect(() => {
    let cancelled = false;
    const scheduleMount = () => {
      if (!cancelled) setMountCanvas(true);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(scheduleMount, { timeout: 600 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(scheduleMount, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isMobileOrTouch =
      window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced && !isMobileOrTouch) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });

      const onRaf = (time: number) => {
        if (!document.hidden && lenis) {
          lenis.raf(time);
        }
        rafId = requestAnimationFrame(onRaf);
      };
      rafId = requestAnimationFrame(onRaf);
      lenis.on("scroll", ScrollTrigger.update);
    }

    let floatTween: gsap.core.Tween | null = null;
    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.from(".hero-stagger", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        });

        floatTween = gsap.to(".hero-float-card", {
          y: -6,
          duration: 3.2,
          stagger: 0.35,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, heroRef);

    // Pause infinite hero card float tween when hero is scrolled out of view
    let io: IntersectionObserver | null = null;
    if (heroRef.current && floatTween && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) floatTween?.resume();
          else floatTween?.pause();
        },
        { threshold: 0.01 },
      );
      io.observe(heroRef.current);
    }

    return () => {
      io?.disconnect();
      ctx.revert();
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-x-clip bg-[#dfe6ed] text-slate-900"
    >
      <HeroNavbar />

      {/* Full-bleed lazy-loaded 3D 3-Wing PG Building in Overcast Rain */}
      <div className="absolute inset-0 z-0">
        {mountCanvas ? (
          <HeroCanvas scrollProgressRef={scrollProgressRef} />
        ) : (
          <WebGLFallback />
        )}
      </div>

      {/* Subtle light overcast scrim at top/bottom for crisp dark-slate readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[44%] bg-gradient-to-b from-[#eef3f7]/90 via-[#e4ecf2]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-slate-900/55 via-slate-900/20 to-transparent"
      />

      {/* Desktop Frosted Light-Glass Info Cards tucked cleanly to edges */}
      <FloatingInfoCards variant="desktop" />

      {/* Main Hero Content anchored cleanly in upper band so the 3-wing facade dominates */}
      <div className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-5 pt-24 pb-14 sm:px-8 sm:pt-28 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="hero-stagger mb-2.5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3.5 py-1 text-xs font-medium tracking-wide text-slate-800 shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-teal-700" />
            <span>Modern Overcast Architectural 3D Experience</span>
          </div>

          <h1 className="hero-stagger text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.1rem] lg:leading-[1.05]">
            FIND YOUR{" "}
            <span className="bg-gradient-to-r from-teal-700 to-cyan-700 bg-clip-text text-transparent">
              PERFECT PG.
            </span>
          </h1>

          <p className="hero-stagger mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            Discover comfortable PG accommodation and experience smarter,
            simpler PG living with Kings &amp; Queens.
          </p>

          <div className="hero-stagger mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-10 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white shadow-lg transition-all hover:bg-teal-800"
            >
              <a href="#explore">
                Explore PGs
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-10 rounded-full border-slate-900/20 bg-white/78 px-6 text-sm font-medium text-slate-900 shadow-sm backdrop-blur-md transition-all hover:border-teal-700/40 hover:bg-white"
            >
              <a href="#owners">
                <Building2 className="mr-2 h-4 w-4 text-teal-700" />
                Manage Your PG
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile / Tablet 2x2 Frosted Light Cards below the 3D building */}
        <FloatingInfoCards variant="mobile" />
      </div>

      {/* Subtle Animated Scroll Indicator */}
      <a
        href="#explore"
        aria-label="Scroll to explore PGs"
        className="group absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-semibold tracking-widest text-white/90 uppercase drop-shadow"
      >
        <span>Scroll</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 bg-white/20 backdrop-blur-md">
          <ChevronDown className="h-3.5 w-3.5 animate-bounce text-white" />
        </span>
      </a>
    </section>
  );
}
