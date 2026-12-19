"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { PHILOSOPHY_STAGES } from "@/data/portfolio";
import DotMatrixAvatar from "./DotMatrixAvatar";
import { ArrowIcon, CodeIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

const NODE_POSITIONS = [
  { angle: -90, x: 180, y: 34 },
  { angle: -18, x: 319, y: 135 },
  { angle: 54, x: 266, y: 298 },
  { angle: 126, x: 94, y: 298 },
  { angle: 198, x: 41, y: 135 },
] as const;

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PHILOSOPHY_STAGES[activeIndex];
  const activePos = NODE_POSITIONS[activeIndex];

  return (
    <section
      className="px-[6vw] pb-[140px] pt-[175px] max-[900px]:px-[22px] max-[900px]:py-[100px]"
      id="about"
    >
      <SectionLabel number="01" title="About" reveal />

      <div className="grid min-h-[650px] grid-cols-[0.6fr_1.4fr] items-center gap-[6vw] max-[900px]:mt-20 max-[900px]:min-h-0 max-[900px]:grid-cols-1">
        {/* Left: Interactive Engineering Philosophy Orbital Visualization */}
        <div className="grid justify-items-center gap-7 max-[560px]:py-2" data-reveal>
          <div
            className="relative aspect-square w-[clamp(250px,26vw,350px)] max-[560px]:w-[min(220px,62vw)]"
            role="region"
            aria-label="Interactive engineering philosophy cycle: Discover, Design, Develop, Deploy, Improve"
          >
            <svg
              viewBox="0 0 360 360"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <circle
                cx="180"
                cy="180"
                r="146"
                fill="none"
                stroke="rgba(16,16,16,0.18)"
                strokeWidth="1"
              />
              <circle
                cx="180"
                cy="180"
                r="98"
                fill="none"
                stroke="rgba(16,16,16,0.12)"
                strokeDasharray="3 5"
                strokeWidth="1"
              />
              <motion.line
                x1="180"
                y1="180"
                animate={{ x2: activePos.x, y2: activePos.y }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                stroke="#ff4d00"
                strokeWidth="1.25"
                strokeOpacity="0.65"
              />
              <motion.circle
                r="13"
                fill="none"
                stroke="#ff4d00"
                strokeWidth="1.2"
                animate={{ cx: activePos.x, cy: activePos.y }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
              />
              <circle cx="180" cy="180" r="40" fill="#ff4d00" />
            </svg>

            <div
              className="pointer-events-none absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center text-[var(--white)]"
              aria-hidden="true"
            >
              <CodeIcon className="w-[30px]" />
            </div>

            {PHILOSOPHY_STAGES.map((stage, index) => {
              const pos = NODE_POSITIONS[index];
              const isActive = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  aria-label={`${stage.number} ${stage.label}: ${stage.headline}`}
                  style={{
                    left: `${(pos.x / 360) * 100}%`,
                    top: `${(pos.y / 360) * 100}%`,
                  }}
                  className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 border-0 bg-transparent p-1.5"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full border-[1.5px] transition-all duration-250 group-hover:scale-120 group-hover:border-[var(--acid)] group-hover:bg-[var(--acid)] ${
                      isActive
                        ? "scale-120 border-[var(--acid)] bg-[var(--acid)]"
                        : "border-[var(--ink)] bg-[var(--paper)]"
                    }`}
                  />
                  <span
                    className={`whitespace-nowrap rounded-full border px-[7px] py-[3px] font-[family-name:var(--mono)] text-[8px] tracking-[0.08em] transition-colors duration-250 max-[560px]:px-1.5 max-[560px]:text-[7px] ${
                      isActive
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                        : "border-[var(--line)] bg-[var(--paper)]"
                    }`}
                  >
                    <em className="not-italic text-[var(--acid)]">
                      {stage.number}
                    </em>{" "}
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="w-full max-w-[390px] border-t border-[var(--line)] pt-[18px]"
            aria-live="polite"
          >
            <div
              className="mb-3.5 flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Engineering cycle stages"
            >
              {PHILOSOPHY_STAGES.map((stage, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-full border px-[9px] py-[5px] font-[family-name:var(--mono)] text-[8px] tracking-[0.08em] transition-colors duration-200 ${
                      isActive
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                        : "border-[var(--line)] bg-transparent"
                    }`}
                  >
                    <span className="text-[var(--acid)]">{stage.number}</span>{" "}
                    {stage.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <div className="mb-2 flex flex-wrap justify-between gap-2 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em]">
                  <span className="text-[var(--acid)]">
                    {activeStage.number} / {activeStage.label}
                  </span>
                  <span className="text-[var(--muted)]">{activeStage.focus}</span>
                </div>
                <h3 className="mb-2 font-[family-name:var(--display)] text-[20px] font-medium tracking-[-0.03em]">
                  {activeStage.headline}
                </h3>
                <p className="m-0 text-[13.5px] leading-[1.72] text-[#45423c]">
                  {activeStage.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Authentic Editorial Introduction */}
        <div data-reveal>
          <p className="mb-6 mt-0 font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
            The mind behind the build
          </p>
          <h2 className="m-0 max-w-[1000px] font-[family-name:var(--display)] text-[clamp(46px,6.5vw,98px)] font-medium leading-none tracking-[-0.065em] max-[900px]:text-[clamp(48px,12vw,82px)]">
            Curious by nature.
            <br />
            <em className="font-normal text-[var(--acid)]">
              Engineer by craft.
            </em>
          </h2>
          <div className="ml-auto mt-[52px] grid max-w-[580px] gap-6 border-l border-[var(--line)] pl-7 max-[900px]:ml-0 max-[900px]:mt-10 max-[900px]:pl-5">
            <p className="m-0 font-[family-name:var(--display)] text-[clamp(18px,1.5vw,21.5px)] font-normal leading-[1.54] tracking-[-0.02em] text-[var(--ink)] [text-wrap:pretty]">
              I enjoy the space where{" "}
              <span className="font-medium">logic meets creativity</span> —
              turning complicated requirements into{" "}
              <span className="underline decoration-[var(--acid)] decoration-[1.5px] underline-offset-[5px]">
                simple experiences
              </span>
              , connecting ideas through technology and building applications that
              solve real problems.
            </p>
            <p className="m-0 font-[family-name:var(--body)] text-[15.5px] font-normal leading-[1.82] tracking-[-0.005em] text-[#43403a] [text-wrap:pretty]">
              Over the past{" "}
              <strong className="font-semibold text-[var(--ink)]">
                3 years
              </strong>
              , I’ve worked on production{" "}
              <strong className="font-semibold text-[var(--ink)]">
                healthcare SaaS
              </strong>{" "}
              applications, exploring everything from intuitive React interfaces
              to secure backend systems. I believe great software should feel{" "}
              <span className="font-medium text-[var(--ink)]">
                effortless on the surface
              </span>{" "}
              and be{" "}
              <span className="font-medium text-[var(--ink)]">
                thoughtfully engineered underneath
              </span>
              .
            </p>
            <div className="mt-1 flex items-start gap-3 border-t border-[var(--line)] pt-5">
              <span
                aria-hidden="true"
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--acid)]"
              />
              <p className="m-0 text-[13.5px] leading-[1.68] text-[#43403a]">
                <span className="font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.09em] text-[var(--ink)]">
                  Based in Tamil Nadu, India
                </span>{" "}
                — Always curious about better ways to design, build and improve
                digital products.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mt-[70px] grid grid-cols-3 border-b border-t border-[var(--line)] max-[900px]:grid-cols-1 max-[560px]:mt-[60px]"
        data-reveal
      >
        {[
          { value: "3", label: "Years — building for the web" },
          { value: "Healthcare SaaS", label: "Production experience" },
          { value: "MERN", label: "Full stack development" },
        ].map((stat, idx) => (
          <div
            key={stat.value}
            className={`flex items-baseline gap-[17px] px-[3vw] py-10 max-[900px]:flex-col max-[900px]:gap-2 max-[900px]:border-r-0 max-[900px]:px-0 max-[900px]:py-7 ${
              idx < 2
                ? "border-r border-[var(--line)] max-[900px]:border-b max-[900px]:border-[var(--line)]"
                : ""
            }`}
          >
            <strong className="max-w-[70%] font-[family-name:var(--display)] text-[clamp(25px,2.7vw,43px)] leading-[0.95] tracking-[-0.06em] max-[560px]:max-w-none">
              {stat.value}
            </strong>
            <span className="font-[family-name:var(--mono)] text-[9px] uppercase text-[var(--muted)]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
      {/* <p className="mb-0 mt-[25px] font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.06em]">
        B.E. Computer Science &amp; Engineering{" "}
        <span className="ml-5 text-[var(--muted)] max-[560px]:ml-0 max-[560px]:mt-2 max-[560px]:block max-[560px]:leading-[1.6]">
          Nandha College of Technology, Erode · Anna University · 2016–2020
        </span>
      </p> */}

      {/* Dot-Matrix Avatar + Deep-Dive /about Link */}
      <Link
        href="/about"
        data-reveal
        className="group relative mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border-[1.5px] border-[rgba(17,17,17,0.22)] bg-[linear-gradient(135deg,rgba(231,227,218,0.72),rgba(255,253,247,0.72))] p-5 shadow-[4px_4px_0_0_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-x-[1px] hover:-translate-y-[2px] hover:border-[var(--ink)] hover:bg-[var(--soft)]/90 hover:shadow-[5px_5px_0_0_var(--acid)] focus-visible:border-[var(--ink)] sm:p-7 sm:shadow-[6px_6px_0_0_rgba(17,17,17,0.08)] sm:hover:shadow-[8px_8px_0_0_var(--acid)]"
      >
        <div className="flex min-w-0 items-center gap-6 max-[560px]:items-start max-[560px]:gap-4">
          <div className="relative shrink-0 sm:border-r sm:border-[var(--line)] sm:pr-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_45%_45%,rgba(255,77,0,0.11),transparent_70%)] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
            />
            <DotMatrixAvatar
              size="sm"
              bordered={false}
              className="relative transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </div>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.12em] text-[var(--acid)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
              Curious about me?
            </span>
            <h3 className="mb-0 mt-1.5 font-[family-name:var(--display)] text-[clamp(22px,2.5vw,32px)] font-medium leading-[1.08] tracking-[-0.04em] text-[var(--ink)]">
              Know more about my journey, work &amp; education
            </h3>
            <p className="mb-0 mt-1.5 max-w-[560px] text-[13.5px] leading-[1.65] text-[#45423c]">
              From production healthcare SaaS to where my engineering journey
              started — step inside for the complete timeline and background.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-3 self-center rounded-full border border-[var(--ink)] px-5 py-3 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors duration-250 group-hover:border-[var(--acid)] group-hover:bg-[var(--acid)] group-hover:text-[var(--white)] max-[560px]:w-full max-[560px]:justify-between">
          Explore full story
          <ArrowIcon className="w-[18px] -rotate-45 transition-transform duration-250 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
        </span>
      </Link>
    </section>
  );
}
