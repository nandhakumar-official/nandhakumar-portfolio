"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type CinematicLoaderProps = {
  onRevealStart: () => void;
  onComplete: () => void;
};

export default function CinematicLoader({
  onRevealStart,
  onComplete,
}: CinematicLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const paperStageRef = useRef<HTMLDivElement>(null);
  const darkCurtainRef = useRef<HTMLDivElement>(null);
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
      // Initial state: N from top-left, K from bottom-right, dark curtain parked below
      gsap.set(letterNRef.current, {
        x: "-28vw",
        y: "-24vh",
        opacity: 0,
      });
      gsap.set(letterKRef.current, {
        x: "28vw",
        y: "24vh",
        opacity: 0,
      });
      gsap.set(dotRef.current, { scale: 0, opacity: 0 });
      gsap.set(doneWordRef.current, { yPercent: 110 });
      gsap.set(tagNextRef.current, { yPercent: 110 });
      gsap.set(darkCurtainRef.current, { yPercent: 100 });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("loader-active");
          onComplete();
        },
      });

      // 0% -> 100% bottom-left numeric counter
      tl.to(
        counterState,
        {
          value: 100,
          duration: 1.75,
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

      // Phase 1 (00:00): N arrives from top-left, K arrives from bottom-right into separated center gap
      tl.to(
        letterNRef.current,
        {
          x: -22,
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: "power3.out",
        },
        0.04
      ).to(
        letterKRef.current,
        {
          x: 22,
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: "power3.out",
        },
        0.04
      );

      // Phase 2 (00:01): At ~100%, N & K close the gap and lock tightly together,
      // while (LOADING) -> (DONE) and right label flips inside masked lines
      tl.to(
        [letterNRef.current, letterKRef.current],
        {
          x: 0,
          y: 0,
          duration: 0.56,
          ease: "expo.inOut",
        },
        1.18
      )
        .to(
          dotRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "back.out(2.2)",
          },
          1.52
        )
        .to(
          loadingWordRef.current,
          {
            yPercent: -110,
            duration: 0.36,
            ease: "power3.inOut",
          },
          1.56
        )
        .to(
          doneWordRef.current,
          {
            yPercent: 0,
            duration: 0.36,
            ease: "power3.inOut",
          },
          1.58
        )
        .to(
          tagTopRef.current,
          {
            yPercent: -110,
            duration: 0.36,
            ease: "power3.inOut",
          },
          1.56
        )
        .to(
          tagNextRef.current,
          {
            yPercent: 0,
            duration: 0.36,
            ease: "power3.inOut",
          },
          1.58
        );

      // Phase 3 (00:02 -> 00:03): Dark curtain sweeps up over light loader, then lifts to reveal Navbar + Hero
      tl.to(
        darkCurtainRef.current,
        {
          yPercent: 0,
          duration: 0.54,
          ease: "power4.inOut",
          onComplete: () => {
            if (paperStageRef.current) {
              gsap.set(paperStageRef.current, { autoAlpha: 0 });
            }
          },
        },
        2.06
      ).to(
        darkCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.68,
          ease: "power4.inOut",
          onStart: () => {
            if (!revealed) {
              revealed = true;
              document.body.classList.remove("loader-active");
              onRevealStart();
            }
          },
        },
        2.64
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
      className="fixed inset-0 z-[500] overflow-hidden pointer-events-auto"
      role="status"
      aria-label="Loading portfolio"
    >
      {/* Light Editorial Loader Stage (00:00 -> 00:01) */}
      <div
        ref={paperStageRef}
        className="relative h-full w-full bg-[var(--paper)] text-[var(--ink)]"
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
              className="absolute inset-0 block whitespace-nowrap text-[var(--muted)]"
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
          <div className="inline-flex select-none items-baseline font-[family-name:var(--display)] text-[clamp(86px,14vw,190px)] font-bold leading-[0.82] tracking-[-0.1em] text-[var(--ink)]">
            <span ref={letterNRef} className="inline-block will-change-transform">
              N
            </span>
            <span ref={letterKRef} className="inline-block will-change-transform">
              K
            </span>
            <span
              ref={dotRef}
              className="ml-[0.06em] inline-block text-[var(--acid)] will-change-transform"
            >
              .
            </span>
          </div>
        </div>

        {/* Left-side masked (LOADING) -> (DONE) */}
        <div
          className="absolute left-[clamp(22px,15vw,230px)] top-[58%] overflow-hidden font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.12em] max-sm:left-[4vw] max-sm:top-auto max-sm:bottom-[104px]"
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
              className="absolute inset-0 block whitespace-nowrap text-[var(--acid)]"
            >
              (DONE)
            </span>
          </div>
        </div>

        {/* Bottom-left oversized thin 0% -> 100% counter */}
        <div className="absolute bottom-[20px] left-[3.5vw]">
          <span
            ref={counterRef}
            className="block font-[family-name:var(--display)] text-[clamp(56px,8.2vw,124px)] font-normal leading-[0.88] tracking-[-0.05em] text-[var(--ink)] tabular-nums"
          >
            0%
          </span>
        </div>
      </div>

      {/* Full-screen Dark Wipe Curtain (00:02 -> 00:03) */}
      <div
        ref={darkCurtainRef}
        style={{ transform: "translateY(100%)" }}
        className="absolute inset-0 bg-[var(--ink)] will-change-transform"
        aria-hidden="true"
      />
    </div>
  );
}
