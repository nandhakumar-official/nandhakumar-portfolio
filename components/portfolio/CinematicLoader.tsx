"use client";

import { memo, useEffect, useRef } from "react";
import gsap from "gsap";

type CinematicLoaderProps = {
  onRevealStart: () => void;
  onComplete: () => void;
};

function CinematicLoader({
  onRevealStart,
  onComplete,
}: CinematicLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const letterNRef = useRef<HTMLSpanElement>(null);
  const letterKRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const loadingWordRef = useRef<HTMLSpanElement>(null);
  const doneWordRef = useRef<HTMLSpanElement>(null);
  const tagTopRef = useRef<HTMLSpanElement>(null);
  const tagNextRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    document.body.classList.add("loader-active");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.body.classList.remove("loader-active");
      onRevealStart();
      onComplete();
      return;
    }

    const counterState = { value: 0 };
    let revealed = false;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("loader-active");
          onComplete();
        },
      });

      // Smooth 0% -> 100% bottom-left numeric counter
      tl.to(
        counterState,
        {
          value: 100,
          duration: 1.45,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = `${Math.round(
                counterState.value
              )}%`;
            }
          },
        },
        0
      );

      // Phase 1: N glides smoothly from upper-left, K from lower-right into separated center stance
      tl.fromTo(
        letterNRef.current,
        { x: -56, y: -36, scale: 0.94, opacity: 0 },
        {
          x: -14,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
          force3D: true,
        },
        0.06
      ).fromTo(
        letterKRef.current,
        { x: 56, y: 36, scale: 0.94, opacity: 0 },
        {
          x: 14,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
          force3D: true,
        },
        0.06
      );

      // Phase 2: N & K lock tightly together, orange dot settles, and labels flip cleanly inside overflow masks
      tl.to(
        [letterNRef.current, letterKRef.current],
        {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "expo.inOut",
          force3D: true,
        },
        0.96
      )
        .fromTo(
          dotRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.32,
            ease: "back.out(2.2)",
            force3D: true,
          },
          1.28
        )
        .fromTo(
          loadingWordRef.current,
          { yPercent: 0, opacity: 1 },
          {
            yPercent: -115,
            opacity: 0,
            duration: 0.34,
            ease: "power3.inOut",
          },
          1.3
        )
        .fromTo(
          doneWordRef.current,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.34,
            ease: "power3.inOut",
          },
          1.32
        )
        .fromTo(
          tagTopRef.current,
          { yPercent: 0, opacity: 1 },
          {
            yPercent: -115,
            opacity: 0,
            duration: 0.34,
            ease: "power3.inOut",
          },
          1.3
        )
        .fromTo(
          tagNextRef.current,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.34,
            ease: "power3.inOut",
          },
          1.32
        );

      // Phase 3: Single seamless upward curtain reveal directly into the Hero (no black flash)
      tl.to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.72,
          ease: "power4.inOut",
          force3D: true,
          onStart: () => {
            if (!revealed) {
              revealed = true;
              document.body.classList.remove("loader-active");
              onRevealStart();
            }
          },
        },
        1.78
      );
    }, overlayRef);

    return () => {
      document.body.classList.remove("loader-active");
      ctx.revert();
    };
  }, [onComplete, onRevealStart]);

  return (
    <div
      ref={overlayRef}
      className="pointer-events-auto fixed inset-0 z-[500] overflow-hidden border-b border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] will-change-transform"
      role="status"
      aria-label="Loading portfolio"
    >
      {/* Upper-right masked label flip */}
      <div
        className="absolute right-[clamp(22px,10vw,150px)] top-[28%] overflow-hidden font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--ink)] max-[560px]:top-7 max-[560px]:text-[9px]"
        aria-hidden="true"
      >
        <div className="relative h-[16px]">
          <span ref={tagTopRef} className="block whitespace-nowrap">
            FULL STACK DEVELOPER · MERN
          </span>
          <span
            ref={tagNextRef}
            className="absolute inset-0 block translate-y-[115%] whitespace-nowrap text-[var(--muted)] opacity-0"
          >
            NANDHAKUMAR
          </span>
        </div>
      </div>

      {/* Center N + K merging mark */}
      <div
        className="absolute inset-0 grid place-items-center"
        aria-hidden="true"
      >
        <div className="inline-flex select-none items-baseline gap-[0.02em] font-[family-name:var(--display)] text-[clamp(86px,14vw,190px)] font-bold leading-[0.86] tracking-[-0.06em] text-[var(--ink)]">
          <span
            ref={letterNRef}
            className="inline-block opacity-0 will-change-transform"
          >
            N
          </span>
          <span
            ref={letterKRef}
            className="inline-block opacity-0 will-change-transform"
          >
            K
          </span>
          <span
            ref={dotRef}
            className="ml-[0.04em] inline-block scale-0 text-[var(--acid)] opacity-0 will-change-transform"
          >
            .
          </span>
        </div>
      </div>

      {/* Left-side masked (LOADING) -> (DONE) */}
      <div
        className="absolute left-[clamp(22px,15vw,230px)] top-[58%] overflow-hidden font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.12em] max-sm:bottom-[104px] max-sm:left-[4vw] max-sm:top-auto"
        aria-hidden="true"
      >
        <div className="relative h-[16px]">
          <span
            ref={loadingWordRef}
            className="block whitespace-nowrap text-[var(--muted)]"
          >
            (LOADING)
          </span>
          <span
            ref={doneWordRef}
            className="absolute inset-0 block translate-y-[115%] whitespace-nowrap text-[var(--acid)] opacity-0"
          >
            (DONE)
          </span>
        </div>
      </div>

      {/* Bottom-left oversized 0% -> 100% counter */}
      <div className="absolute bottom-[20px] left-[3.5vw]">
        <span
          ref={counterRef}
          className="block font-[family-name:var(--display)] text-[clamp(56px,8.2vw,124px)] font-normal leading-[0.88] tracking-[-0.05em] text-[var(--ink)] tabular-nums"
        >
          0%
        </span>
      </div>
    </div>
  );
}

export default memo(CinematicLoader);
