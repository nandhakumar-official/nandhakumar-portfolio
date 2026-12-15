"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    const updateContext = (target: HTMLElement | null) => {
      if (!target) return;
      const onDark = Boolean(target.closest("#services, #lab, #contact"));
      const onTextInput = Boolean(target.closest("input, textarea"));
      const onInteractive = Boolean(
        target.closest(
          "a, button, [role='option'], [role='tab'], .project-visual"
        )
      );

      ring.classList.toggle("cursor-dark", onDark);
      ring.classList.toggle("cursor-text-input", onTextInput);
      dot.classList.toggle("cursor-text-input", onTextInput);
      ring.classList.toggle("cursor-active", onInteractive && !onTextInput);
    };

    const onMove = (event: MouseEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      document.body.classList.add("cursor-ready");
      updateContext(event.target as HTMLElement | null);
    };

    const onLeave = () => {
      document.body.classList.remove("cursor-ready");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("cursor-ready");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[1000] h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--acid)] opacity-0 transition-opacity duration-150"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[1000] grid h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(17,17,17,0.35)] bg-transparent opacity-0 transition-[width,height,border-color,opacity,transform] duration-200"
        aria-hidden="true"
      />
    </>
  );
}
