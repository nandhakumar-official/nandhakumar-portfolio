"use client";

import { useEffect, useState } from "react";

const DARK_SECTIONS = ["services", "lab", "contact", "education"] as const;

export default function ScrollRail() {
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.35);

      const probeY = window.innerHeight - 44;
      let darkHit = false;
      for (const id of DARK_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          darkHit = true;
          break;
        }
      }
      setOnDark(darkHit);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-[90] grid h-10 w-10 place-items-center rounded-full border font-[family-name:var(--mono)] text-[13px] transition-all duration-300 hover:border-[var(--acid)] hover:bg-[var(--acid)] hover:text-[var(--white)] lg:bottom-7 lg:right-6 ${
        onDark
          ? "border-white/25 bg-[rgba(17,17,17,0.75)] text-[var(--paper)] backdrop-blur-sm"
          : "border-[var(--line)] bg-[rgba(242,239,232,0.85)] text-[var(--ink)] backdrop-blur-sm"
      } ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      ↑
    </a>
  );
}
