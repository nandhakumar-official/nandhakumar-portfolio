"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const HeroOrbitalScene = lazy(() => import("./HeroOrbitalScene"));

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      (window.WebGL2RenderingContext && canvas.getContext("webgl2")) ||
        canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

export default function HeroOrbitalBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [canRender, setCanRender] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 700px), (pointer: coarse)");

    const updateCapabilities = () => {
      setIsMobile(mobile.matches);
      setCanRender(!reducedMotion.matches && supportsWebGL());
    };

    updateCapabilities();
    reducedMotion.addEventListener("change", updateCapabilities);
    mobile.addEventListener("change", updateCapabilities);

    return () => {
      reducedMotion.removeEventListener("change", updateCapabilities);
      mobile.removeEventListener("change", updateCapabilities);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !canRender) return;

    const onPointerMove = (event: PointerEvent) => {
      if (isMobile) return;
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      const hero = container.closest(".hero-section");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      scrollRef.current = Math.max(0, Math.min(1, -rect.top / rect.height));
    };
    const observer = new IntersectionObserver(
      ([entry]) => setIsActive(entry.isIntersecting && !document.hidden),
      { rootMargin: "120px" }
    );
    const onVisibilityChange = () => {
      setIsActive(!document.hidden && container.getBoundingClientRect().bottom > 0);
    };

    observer.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [canRender, isMobile]);

  return (
    <div
      ref={containerRef}
      className={`hero-orbital-background pointer-events-none absolute right-[-2%] top-[13%] z-[1] h-[66%] min-h-[430px] w-[min(53vw,790px)] [contain:layout_paint] max-[900px]:right-[-22%] max-[900px]:top-[18%] max-[900px]:h-[47%] max-[900px]:min-h-[330px] max-[900px]:w-[58vw] max-[900px]:opacity-[0.68] max-[560px]:right-[-34%] max-[560px]:top-[21%] max-[560px]:h-[38%] max-[560px]:min-h-[260px] max-[560px]:w-[86vw] max-[560px]:opacity-[0.42] [&_canvas]:pointer-events-none [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full${
        canRender ? " webgl-ready" : ""
      }`}
      aria-hidden="true"
    >
      <div className="hero-orbital-fallback">
        <span />
        <span />
        <i />
      </div>
      {canRender && (
        <Suspense fallback={null}>
          <HeroOrbitalScene
            active={isActive}
            mobile={isMobile}
            pointerRef={pointerRef}
            scrollRef={scrollRef}
          />
        </Suspense>
      )}
      <span className="absolute bottom-[5%] right-[7%] flex items-center gap-[9px] font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.1em] max-[900px]:hidden">
        <i className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
        Available for work
      </span>
    </div>
  );
}
