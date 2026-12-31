"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type IntroPhase = "playing" | "fallback" | "fading" | "done";

// Module-level so it resets on every full document load/reload while skipping replay on SPA navigation to "/".
let hasPlayedInDocumentLoad = false;
const START_STALL_MS = 5000;
const FALLBACK_HOLD_MS = 1200;
const FADE_DURATION_MS = 700;
const MAX_SAFETY_MS = 26000;

export function LoadingVideoOverlay() {
  const [phase, setPhase] = useState<IntroPhase>(() =>
    hasPlayedInDocumentLoad ? "done" : "playing",
  );
  const [showedFallback, setShowedFallback] = useState(false);

  const phaseRef = useRef<IntroPhase>(phase);
  const hasStartedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const startStallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const maxSafetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackFadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savedOverflowRef = useRef<{ html: string; body: string } | null>(null);

  const clearTimer = useCallback(
    (ref: React.MutableRefObject<ReturnType<typeof setTimeout> | null>) => {
      if (ref.current !== null) {
        clearTimeout(ref.current);
        ref.current = null;
      }
    },
    [],
  );

  const clearAllTimers = useCallback(() => {
    clearTimer(startStallTimerRef);
    clearTimer(maxSafetyTimerRef);
    clearTimer(fallbackFadeTimerRef);
    clearTimer(doneTimerRef);
  }, [clearTimer]);

  const restoreScroll = useCallback(() => {
    if (!savedOverflowRef.current) return;
    document.documentElement.style.overflow = savedOverflowRef.current.html;
    document.body.style.overflow = savedOverflowRef.current.body;
    savedOverflowRef.current = null;
  }, []);

  const lockScroll = useCallback(() => {
    if (savedOverflowRef.current) return;
    savedOverflowRef.current = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow,
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }, []);

  const completeIntro = useCallback(() => {
    doneTimerRef.current = null;
    if (phaseRef.current === "done") return;
    // Mark played only on completion so StrictMode double-mounts and mid-fade states never short-circuit.
    hasPlayedInDocumentLoad = true;
    restoreScroll();
    phaseRef.current = "done";
    setPhase("done");
  }, [restoreScroll]);

  const startFadeOut = useCallback(() => {
    if (phaseRef.current !== "playing" && phaseRef.current !== "fallback") {
      return;
    }
    phaseRef.current = "fading";
    clearTimer(startStallTimerRef);
    clearTimer(maxSafetyTimerRef);
    clearTimer(fallbackFadeTimerRef);
    setPhase("fading");

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeMs = prefersReducedMotion ? 0 : FADE_DURATION_MS;

    clearTimer(doneTimerRef);
    doneTimerRef.current = setTimeout(completeIntro, fadeMs);
  }, [clearTimer, completeIntro]);

  const enterFallback = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "fallback";
    clearTimer(startStallTimerRef);
    setShowedFallback(true);
    setPhase("fallback");

    clearTimer(fallbackFadeTimerRef);
    fallbackFadeTimerRef.current = setTimeout(startFadeOut, FALLBACK_HOLD_MS);
  }, [clearTimer, startFadeOut]);

  const handlePlaying = useCallback(() => {
    hasStartedRef.current = true;
    clearTimer(startStallTimerRef);
  }, [clearTimer]);

  useEffect(() => {
    let cancelled = false;

    if (phaseRef.current === "done") {
      return;
    }

    lockScroll();

    if (phaseRef.current === "playing") {
      const video = videoRef.current;
      if (video) {
        if (video.error) {
          queueMicrotask(() => {
            if (!cancelled) enterFallback();
          });
        } else {
          video.muted = true;
          video.defaultMuted = true;
          video.play().catch(() => {
            if (!cancelled) enterFallback();
          });
        }
      }

      if (!hasStartedRef.current) {
        clearTimer(startStallTimerRef);
        startStallTimerRef.current = setTimeout(() => {
          if (!hasStartedRef.current) {
            enterFallback();
          }
        }, START_STALL_MS);
      }

      clearTimer(maxSafetyTimerRef);
      maxSafetyTimerRef.current = setTimeout(() => {
        if (phaseRef.current === "playing" || phaseRef.current === "fallback") {
          startFadeOut();
        }
      }, MAX_SAFETY_MS);
    } else if (phaseRef.current === "fallback") {
      clearTimer(fallbackFadeTimerRef);
      fallbackFadeTimerRef.current = setTimeout(startFadeOut, FALLBACK_HOLD_MS);
      clearTimer(maxSafetyTimerRef);
      maxSafetyTimerRef.current = setTimeout(startFadeOut, MAX_SAFETY_MS);
    } else if (phaseRef.current === "fading") {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      clearTimer(doneTimerRef);
      doneTimerRef.current = setTimeout(
        completeIntro,
        prefersReducedMotion ? 0 : FADE_DURATION_MS,
      );
    }

    return () => {
      cancelled = true;
      clearAllTimers();
      restoreScroll();
    };
  }, [
    clearAllTimers,
    clearTimer,
    completeIntro,
    enterFallback,
    lockScroll,
    restoreScroll,
    startFadeOut,
  ]);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      data-kq-intro-overlay=""
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-700 ease-out motion-reduce:transition-none ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {showedFallback ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/kq-logo-trimmed.png"
          alt="Kings & Queens"
          width={785}
          height={830}
          decoding="async"
          className="h-auto w-56 max-w-[65vw] object-contain sm:w-72"
        />
      ) : (
        <video
          ref={videoRef}
          src="/loading.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate noremoteplayback"
          aria-label="Kings & Queens loading animation"
          onPlaying={handlePlaying}
          onEnded={startFadeOut}
          onError={enterFallback}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
