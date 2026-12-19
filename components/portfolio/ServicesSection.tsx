"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CAPABILITIES, type CapabilityItem } from "@/data/portfolio";
import { ArrowIcon, SparkIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

function CapabilitySchematic({ id }: { id: CapabilityItem["schematicId"] }) {
  if (id === "frontend") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="mt-6 w-full max-w-[220px] text-white/70"
        aria-hidden="true"
      >
        <rect x="4" y="14" width="52" height="28" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <text x="30" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="var(--mono)">UI</text>
        <line x1="56" y1="28" x2="82" y2="28" stroke="#ff4d00" strokeWidth="1.2" />
        <rect x="82" y="14" width="56" height="28" rx="4" fill="none" stroke="#ff4d00" strokeOpacity="0.85" />
        <text x="110" y="31" textAnchor="middle" fill="#fffdf7" fontSize="8" fontFamily="var(--mono)">FLOW</text>
        <line x1="138" y1="28" x2="164" y2="28" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="164" y="14" width="52" height="28" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <text x="190" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="var(--mono)">ACCESS</text>
      </svg>
    );
  }

  if (id === "backend") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="mt-6 w-full max-w-[220px] text-white/70"
        aria-hidden="true"
      >
        <rect x="4" y="14" width="52" height="28" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <text x="30" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="var(--mono)">API</text>
        <line x1="56" y1="28" x2="82" y2="28" stroke="#ff4d00" strokeWidth="1.2" />
        <rect x="82" y="14" width="56" height="28" rx="4" fill="none" stroke="#ff4d00" strokeOpacity="0.85" />
        <text x="110" y="31" textAnchor="middle" fill="#fffdf7" fontSize="8" fontFamily="var(--mono)">SECURITY</text>
        <line x1="138" y1="28" x2="164" y2="28" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="164" y="14" width="52" height="28" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <text x="190" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="var(--mono)">DATA</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 56"
      className="mt-6 w-full max-w-[220px] text-white/70"
      aria-hidden="true"
    >
      <rect x="4" y="14" width="52" height="28" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <text x="30" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="var(--mono)">STRIPE</text>
      <line x1="56" y1="28" x2="82" y2="28" stroke="#ff4d00" strokeWidth="1.2" />
      <rect x="82" y="14" width="56" height="28" rx="4" fill="none" stroke="#ff4d00" strokeOpacity="0.85" />
      <text x="110" y="31" textAnchor="middle" fill="#fffdf7" fontSize="8" fontFamily="var(--mono)">OCR / AI</text>
      <line x1="138" y1="28" x2="164" y2="28" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="164" y="14" width="52" height="28" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <text x="190" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="var(--mono)">AUTO</text>
    </svg>
  );
}

type ServicesSectionProps = {
  onOpenProjectByAnchor?: (anchor: string) => void;
};

export default function ServicesSection({
  onOpenProjectByAnchor,
}: ServicesSectionProps) {
  const [expandedNumber, setExpandedNumber] = useState<string | null>("01");

  const toggle = (number: string) => {
    setExpandedNumber((current) => (current === number ? null : number));
  };

  return (
    <section
      className="bg-[var(--ink)] px-[6vw] py-[140px] text-[var(--white)] max-[900px]:px-[22px] max-[900px]:py-[92px]"
      id="services"
    >
      <div
        className="mb-20 grid grid-cols-[0.5fr_1.25fr] gap-y-11 max-[900px]:mb-12 max-[900px]:grid-cols-1 max-[900px]:gap-7"
        data-reveal
      >
        <SectionLabel
          number="02"
          title="What I do"
          lineClassName="bg-[var(--white)]"
        />
        <div>
          <h2 className="m-0 font-[family-name:var(--display)] text-[clamp(48px,6.5vw,96px)] font-medium leading-[0.96] tracking-[-0.065em] max-[900px]:text-[clamp(42px,11.5vw,76px)]">
            Beyond the
            <br />
            <em className="font-normal text-[var(--acid)]">interface.</em>
          </h2>
          <p className="mb-0 mt-7 max-w-[540px] text-[15px] leading-[1.75] text-[#c8c3ba] [text-wrap:pretty] max-[900px]:mt-5">
            Good products need more than good-looking screens. They need
            thoughtful engineering behind every interaction.
          </p>
        </div>
      </div>

      <div className="services-grid grid grid-cols-3 border-t border-white/20 max-[900px]:grid-cols-1 max-[900px]:gap-5 max-[900px]:border-t-0">
        {CAPABILITIES.map((service, index) => {
          const isOpen = expandedNumber === service.number;
          return (
            <article
              className={`service-card relative flex min-h-[490px] flex-col border-white/20 p-7 transition-colors duration-350 hover:bg-white/[0.03] sm:p-8 lg:p-[38px] max-[900px]:min-h-0 max-[900px]:border ${
                index < CAPABILITIES.length - 1 ? "min-[901px]:border-r" : ""
              } ${isOpen ? "bg-white/[0.03]" : ""}`}
              key={service.number}
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5 pt-1">
                  <span className="font-[family-name:var(--mono)] text-[10px] text-[var(--acid)]">
                    {service.number}
                  </span>
                  <span className="font-[family-name:var(--mono)] text-[9px] tracking-[0.1em] text-[#aaa6a0]">
                    {service.category}
                  </span>
                </div>
                <a
                  href={service.primaryRedirect.anchor}
                  onClick={(e) => {
                    if (onOpenProjectByAnchor) {
                      e.preventDefault();
                      onOpenProjectByAnchor(service.primaryRedirect.anchor);
                    }
                  }}
                  title={service.primaryRedirect.label}
                  aria-label={service.primaryRedirect.label}
                  className="group/arrow grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-transparent text-[var(--white)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[var(--acid)] hover:bg-[var(--acid)]"
                >
                  <ArrowIcon className="w-[18px] -rotate-45 transition-transform duration-250 group-hover/arrow:translate-x-[1px] group-hover/arrow:-translate-y-[1px]" />
                </a>
              </div>

              <SparkIcon className="mb-6 w-10 text-[var(--white)] sm:mb-7 sm:w-11" />
              <h3 className="mb-4 mt-0 font-[family-name:var(--display)] text-[clamp(26px,3vw,44px)] font-medium leading-[1.04] tracking-[-0.05em]">
                {service.title}
              </h3>
              <p className="m-0 max-w-[360px] text-[13.5px] leading-[1.78] text-[#c4bfb6]">
                {service.text}
              </p>

              <ul className="mt-6 grid list-none gap-2.5 border-t border-white/12 p-0 pt-5">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-[12.5px] leading-[1.55] text-white/85"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[7px] h-[5px] w-[5px] rounded-full bg-[var(--acid)]"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <CapabilitySchematic id={service.schematicId} />

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--acid)]">
                  {service.tags}
                </span>
                <button
                  type="button"
                  onClick={() => toggle(service.number)}
                  aria-expanded={isOpen}
                  aria-controls={`capability-panel-${service.number}`}
                  className="shrink-0 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#aaa6a0] transition-colors hover:text-[var(--white)]"
                >
                  {isOpen ? "Hide note −" : "How it helps +"}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`capability-panel-${service.number}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 border-t border-white/15 pt-5">
                      <p className="mb-4 mt-0 text-[12.5px] leading-[1.65] text-[#d6d1c8]">
                        {service.architectureNote}
                      </p>
                      <div className="grid gap-2.5">
                        <span className="font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.1em] text-[#8b8882]">
                          Applied in
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {service.relatedProjects.map((project) => (
                            <a
                              key={project.anchor}
                              href={project.anchor}
                              onClick={(e) => {
                                if (onOpenProjectByAnchor) {
                                  e.preventDefault();
                                  onOpenProjectByAnchor(project.anchor);
                                }
                              }}
                              className="rounded-full border border-white/20 px-3 py-1.5 font-[family-name:var(--mono)] text-[9px] text-[var(--white)] transition-colors duration-200 hover:border-[var(--acid)] hover:text-[var(--acid)]"
                            >
                              {project.title} ↗
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}
