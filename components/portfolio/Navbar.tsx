"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrambleText from "./ScrambleText";

const navItems = [
  ["ABOUT", "#about"],
  ["WHAT I DO", "#services"],
  ["WORK", "#work"],
  ["LAB", "#lab"],
  ["PROCESS", "#process"],
  ["TOOLBOX", "#toolbox"],
  ["CONTACT", "#contact"],
] as const;

export default function Navbar({
  ready = true,
  skipIntro = false,
}: {
  ready?: boolean;
  skipIntro?: boolean;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const landedRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  // Synchronized smooth landing when loader completes
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const clearLandingStyles = () => {
      gsap.set(header, { clearProps: "transform,opacity" });
      gsap.set(".nav-land-item", { clearProps: "transform,opacity" });
    };

    if (
      skipIntro ||
      landedRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      clearLandingStyles();
      return;
    }

    if (!ready) {
      const ctx = gsap.context(() => {
        gsap.set(header, { y: -20, opacity: 0 });
        gsap.set(".nav-land-item", { y: -10, opacity: 0 });
      }, headerRef);

      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.14,
        defaults: { ease: "power3.out" },
        onComplete: () => {
          landedRef.current = true;
        },
      });
      tl.fromTo(
        header,
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          clearProps: "transform,opacity",
        }
      ).fromTo(
        ".nav-land-item",
        { y: -10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.04,
          clearProps: "transform,opacity",
        },
        "-=0.4"
      );
    }, headerRef);

    return () => {
      ctx.revert();
      if (landedRef.current) {
        clearLandingStyles();
      }
    };
  }, [ready, skipIntro]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, href]) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 top-0 z-[100] flex w-full items-center justify-between border-b px-[3.5vw] transition-all duration-300 max-[900px]:h-[70px] max-[900px]:px-[22px] ${
          scrolled && !open
            ? "h-[66px] border-[var(--line)] bg-[rgba(243,240,233,0.88)] backdrop-blur-md"
            : open
              ? "h-[70px] border-transparent bg-transparent"
              : "h-[86px] border-transparent"
        }`}
      >
        {/* NK. Brand Logo with lift + dot scale hover */}
        <a
          className="nav-land-item group relative z-[2] inline-flex select-none items-baseline font-[family-name:var(--display)] text-[22px] font-bold leading-none tracking-[-0.04em] text-[var(--ink)] md:text-[24px]"
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Portfolio home"
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-[1px]">
            NK
          </span>
          <span
            className={`transition-transform duration-300 group-hover:scale-125 ${
              open ? "text-[var(--white)]" : "text-[var(--acid)]"
            }`}
          >
            .
          </span>
        </a>

        {/* Desktop Inline Navigation */}
        <nav
          className="site-nav hidden items-center gap-[clamp(24px,3vw,52px)] min-[901px]:flex"
          aria-label="Main navigation"
        >
          {navItems.map(([label, href], index) => (
            <ScrambleText
              as="a"
              text={label}
              ariaLabel={`0${index + 1} ${label}`}
              ariaCurrent={
                activeSection === href.slice(1) ? "location" : undefined
              }
              className={`nav-land-item relative flex gap-[7px] font-[family-name:var(--mono)] text-[11px] uppercase tracking-[0.06em] ${
                activeSection === href.slice(1) ? "nav-active" : ""
              }`.trim()}
              href={href}
              key={href}
              prefix={
                <span className="text-[8px] text-[var(--acid)]">
                  0{index + 1}
                </span>
              }
            />
          ))}
        </nav>

        {/* Desktop Right CTA Pill */}
        <ScrambleText
          as="a"
          text="LET’S TALK"
          className="nav-land-item group hidden items-center gap-2.5 rounded-full border border-[var(--ink)] px-5 py-2.5 font-[family-name:var(--mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper)] min-[901px]:inline-flex"
          href="#contact-form"
          suffix={
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="h-2.5 w-2.5 shrink-0 text-[var(--acid)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 9.5L9.5 2.5" />
              <path d="M4 2.5H9.5V8" />
            </svg>
          }
        />

        {/* Mobile Menu Button */}
        <button
          className="nav-land-item relative z-[3] grid h-[42px] w-[42px] place-content-center gap-[7px] rounded-full border border-[var(--ink)] bg-transparent p-0 min-[901px]:hidden"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((value) => !value)}
        >
          <span
            className={`block h-px w-4 bg-[var(--ink)] transition-transform duration-300 ${
              open ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-4 bg-[var(--ink)] transition-transform duration-300 ${
              open ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </header>

      {/* Mobile Full-Screen Drawer (outside <header> so backdrop-blur never traps fixed positioning) */}
      <nav
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[95] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[var(--acid)] px-[22px] pb-8 pt-[96px] text-[var(--ink)] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] min-[901px]:hidden ${
          open
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-full opacity-0"
        }`}
      >
        <div className="flex flex-col divide-y divide-[rgba(17,17,17,0.16)]">
          {navItems.map(([label, href], index) => {
            const isActive = activeSection === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-3 font-[family-name:var(--display)] text-[clamp(28px,8.5vw,44px)] font-medium leading-none tracking-[-0.05em]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--mono)] text-[10px] tracking-normal text-[var(--ink)]">
                    0{index + 1}
                  </span>
                  <span className={isActive ? "underline underline-offset-4" : ""}>
                    {label}
                  </span>
                </span>
                <span className="font-[family-name:var(--mono)] text-xs opacity-70">
                  ↗
                </span>
              </a>
            );
          })}
        </div>

        <a
          href="#contact-form"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className="mt-6 flex w-full items-center justify-between rounded-full border border-[var(--ink)] bg-[var(--ink)] px-6 py-4 font-[family-name:var(--mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--white)]"
        >
          <span>Let’s talk</span>
          <span className="text-[var(--acid)]">↗</span>
        </a>
      </nav>
    </>
  );
}
