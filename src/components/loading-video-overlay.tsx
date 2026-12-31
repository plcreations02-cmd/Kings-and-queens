"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type IntroPhase = "playing" | "fallback" | "fading" | "done";

const INTRO_STORAGE_KEY = "kq_intro_video_played";
const MAX_OVERLAY_MS = 6500;
const START_STALL_MS = 2000;
const BUFFER_STALL_MS = 2000;
const FALLBACK_HOLD_MS = 700;
const FADE_DURATION_MS = 500;

function readIntroSeen(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {}
}

export function LoadingVideoOverlay() {
  const [phase, setPhase] = useState<IntroPhase>("playing");
  const [showedFallback, setShowedFallback] = useState(false);

  const phaseRef = useRef<IntroPhase>(phase);
  const hasStartedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const startStallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bufferStallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const maxDurationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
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
    clearTimer(bufferStallTimerRef);
    clearTimer(maxDurationTimerRef);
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
    // Set data attribute only after fade finishes so display:none does not clip the opacity transition.
    document.documentElement.dataset.kqIntro = "seen";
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
    clearTimer(bufferStallTimerRef);
    clearTimer(maxDurationTimerRef);
    clearTimer(fallbackFadeTimerRef);
    markIntroSeen();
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
    clearTimer(bufferStallTimerRef);
    setShowedFallback(true);
    setPhase("fallback");

    clearTimer(fallbackFadeTimerRef);
    fallbackFadeTimerRef.current = setTimeout(startFadeOut, FALLBACK_HOLD_MS);
  }, [clearTimer, startFadeOut]);

  const handlePlaying = useCallback(() => {
    hasStartedRef.current = true;
    clearTimer(startStallTimerRef);
    clearTimer(bufferStallTimerRef);
  }, [clearTimer]);

  const handleBuffering = useCallback(() => {
    if (
      phaseRef.current !== "playing" ||
      !hasStartedRef.current ||
      bufferStallTimerRef.current !== null
    ) {
      return;
    }
    bufferStallTimerRef.current = setTimeout(() => {
      bufferStallTimerRef.current = null;
      enterFallback();
    }, BUFFER_STALL_MS);
  }, [enterFallback]);

  const handleTimeUpdate = useCallback(() => {
    if (videoRef.current && videoRef.current.currentTime > 0) {
      hasStartedRef.current = true;
      clearTimer(startStallTimerRef);
      clearTimer(bufferStallTimerRef);
    }
  }, [clearTimer]);

  useEffect(() => {
    let cancelled = false;

    if (
      phaseRef.current === "done" ||
      (phaseRef.current === "playing" && readIntroSeen())
    ) {
      document.documentElement.dataset.kqIntro = "seen";
      phaseRef.current = "done";
      queueMicrotask(() => {
        if (!cancelled) setPhase("done");
      });
      return () => {
        cancelled = true;
      };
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
          startStallTimerRef.current = null;
          if (!hasStartedRef.current) {
            enterFallback();
          }
        }, START_STALL_MS);
      }

      clearTimer(maxDurationTimerRef);
      maxDurationTimerRef.current = setTimeout(() => {
        maxDurationTimerRef.current = null;
        if (phaseRef.current === "playing" || phaseRef.current === "fallback") {
          startFadeOut();
        }
      }, MAX_OVERLAY_MS);
    } else if (phaseRef.current === "fallback") {
      clearTimer(fallbackFadeTimerRef);
      fallbackFadeTimerRef.current = setTimeout(startFadeOut, FALLBACK_HOLD_MS);
      clearTimer(maxDurationTimerRef);
      maxDurationTimerRef.current = setTimeout(() => {
        maxDurationTimerRef.current = null;
        if (phaseRef.current === "playing" || phaseRef.current === "fallback") {
          startFadeOut();
        }
      }, MAX_OVERLAY_MS);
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
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-500 ease-out motion-reduce:transition-none ${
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
          onWaiting={handleBuffering}
          onStalled={handleBuffering}
          onTimeUpdate={handleTimeUpdate}
          onEnded={startFadeOut}
          onError={enterFallback}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
