"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import BrowserMockup from "./BrowserMockup";
import { ArrowIcon } from "./Icons";
import SectionLabel from "./SectionLabel";

const VISUAL_BG: Record<ProjectCaseStudy["mockup"], string> = {
  healthcare: "bg-[#d9ff42] text-[var(--ink)]",
  travel: "bg-[#ff714b] text-[var(--ink)]",
  knowledge: "bg-[#bbb3ff] text-[var(--ink)]",
  roadsense: "bg-[var(--ink)] text-[var(--white)]",
};

type WorkSectionProps = {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
};

export default function WorkSection({
  selectedSlug,
  onSelectSlug,
}: WorkSectionProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture">(
    "overview"
  );
  const [selectedArchNodeId, setSelectedArchNodeId] = useState<string | null>(
    null
  );

  const activeProject: ProjectCaseStudy | null =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? null;

  const activeIndex = activeProject
    ? PROJECTS.findIndex((p) => p.slug === activeProject.slug)
    : -1;

  useEffect(() => {
    if (!activeProject) return;

    document.body.classList.add("menu-open");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject, onSelectSlug]);

  const openCaseStudy = (project: ProjectCaseStudy) => {
    setActiveTab("overview");
    setSelectedArchNodeId(project.architectureNodes[0]?.id ?? null);
    onSelectSlug(project.slug);
  };

  const stepCaseStudy = (direction: -1 | 1) => {
    if (activeIndex < 0) return;
    const nextIndex =
      (activeIndex + direction + PROJECTS.length) % PROJECTS.length;
    openCaseStudy(PROJECTS[nextIndex]);
  };

  const activeArchNode =
    activeProject?.architectureNodes.find((n) => n.id === selectedArchNodeId) ??
    activeProject?.architectureNodes[0] ??
    null;

  return (
    <section
      className="px-[6vw] py-[140px] max-[900px]:px-[22px] max-[900px]:py-[100px]"
      id="work"
    >
      <div
        className="mb-20 grid grid-cols-[0.5fr_1.25fr] items-end gap-y-11 max-[900px]:grid-cols-1 max-[900px]:gap-9"
        data-reveal
      >
        <div>
          <SectionLabel number="03" title="Selected work" />
          <p className="mb-0 mt-6 font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
            A few things brought to life
          </p>
        </div>
        <h2 className="m-0 font-[family-name:var(--display)] text-[clamp(48px,6.5vw,96px)] font-medium leading-[0.96] tracking-[-0.065em] max-[900px]:text-[clamp(48px,12vw,80px)]">
          Built to work.
          <br />
          <em className="font-normal text-[var(--acid)]">Designed to matter.</em>
        </h2>
        <p className="col-start-2 -mt-[18px] ml-auto mb-0 max-w-[480px] text-[15px] leading-[1.75] text-[#45423c] [text-wrap:pretty] max-[900px]:col-start-1 max-[900px]:m-0">
          A collection of ideas, applications and digital experiences shaped
          through code, curiosity and problem-solving.
        </p>
      </div>

      <div className="grid gap-[150px] max-[900px]:gap-[100px]">
        {PROJECTS.map((project, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <article
              className={`project-card grid items-center gap-[5vw] max-[900px]:grid-cols-1 max-[900px]:gap-10 ${
                isEven
                  ? "grid-cols-[0.75fr_1.55fr]"
                  : "grid-cols-[1.55fr_0.75fr]"
              }`}
              id={project.id}
              key={project.title}
            >
              <button
                type="button"
                className={`project-visual group relative grid min-h-[610px] w-full place-items-center overflow-hidden border-0 px-[5vw] py-[7vw] text-left [clip-path:inset(0)] max-[900px]:min-h-[430px] max-[900px]:px-7 max-[900px]:py-[60px] max-[560px]:-mx-[22px] max-[560px]:min-h-[320px] max-[560px]:w-[calc(100%+44px)] max-[560px]:px-4 max-[560px]:py-12 ${
                  VISUAL_BG[project.mockup]
                } ${
                  isEven
                    ? "col-start-2 row-start-1 max-[900px]:col-start-1 max-[900px]:row-start-1"
                    : ""
                }`}
                onClick={() => openCaseStudy(project)}
                aria-label={`Open ${project.title} case study`}
              >
                <span className="absolute left-7 top-6 font-[family-name:var(--mono)] text-[10px] max-[560px]:left-4 max-[560px]:top-4">
                  {project.number}
                </span>
                <span className="absolute right-7 top-6 rounded-full border border-current px-2.5 py-[5px] font-[family-name:var(--mono)] text-[8.5px] tracking-[0.1em] max-[560px]:right-4 max-[560px]:top-4">
                  {project.status}
                </span>
                <BrowserMockup
                  type={project.mockup}
                  tilted={project.mockup === "travel" ? "right" : "left"}
                />
              </button>

              <div
                className={`project-copy ${
                  isEven
                    ? "col-start-1 row-start-1 max-[900px]:col-start-1 max-[900px]:row-auto"
                    : ""
                }`}
                data-reveal
              >
                <div className="flex items-center justify-between gap-3.5 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em]">
                  <span>{project.type}</span>
                  <span className="text-[var(--acid)]">{project.status}</span>
                </div>
                <h3 className="mb-6 mt-[18px] [overflow-wrap:anywhere] font-[family-name:var(--display)] text-[clamp(54px,7vw,106px)] font-medium leading-[0.9] tracking-[-0.07em] max-[900px]:text-[clamp(36px,10vw,64px)]">
                  {project.title}
                </h3>
                <p className="max-w-[450px] text-[15px] leading-[1.8] tracking-[-0.005em] text-[#45423c] [text-wrap:pretty]">
                  {project.summary}
                </p>
                <div className="mt-[22px] flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    className="inline-flex items-center gap-3 border-0 border-b border-[var(--ink)] bg-transparent pb-1.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] transition-colors duration-200 hover:border-[var(--acid)] hover:text-[var(--acid)]"
                    onClick={() => openCaseStudy(project)}
                  >
                    <span>Read case study &amp; architecture</span>
                    <span>↗</span>
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-0 border-b border-[var(--acid)] pb-1.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--acid)] transition-opacity duration-200 hover:opacity-75"
                    >
                      <span>Visit live site</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
                <div className="mt-[55px] flex items-center justify-between max-[560px]:items-end">
                  <div className="flex flex-wrap gap-[7px]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[30px] border border-[var(--line)] px-2.5 py-[7px] font-[family-name:var(--mono)] text-[8px] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border border-[var(--ink)] bg-transparent transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--white)]"
                    onClick={() => openCaseStudy(project)}
                    aria-label={`Open case study for ${project.title}`}
                  >
                    <ArrowIcon className="w-[22px] -rotate-45" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Editorial Case Study Modal / Drawer */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[200] grid place-items-center bg-[rgba(17,17,17,0.72)] p-[clamp(14px,3vw,40px)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => onSelectSlug(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              className="flex max-h-[90svh] w-full max-w-[1120px] flex-col overflow-y-auto border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]"
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-7 py-[18px] max-[560px]:px-[18px]">
                <div className="flex flex-wrap items-center gap-3.5 font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.08em]">
                  <span className="text-[var(--acid)]">
                    {activeProject.number}
                  </span>
                  <span>{activeProject.type}</span>
                  <span className="rounded-full border border-[var(--ink)] px-[9px] py-1 text-[8.5px]">
                    {activeProject.status}
                  </span>
                </div>
                <button
                  type="button"
                  className="rounded-full border border-[var(--ink)] bg-transparent px-3.5 py-2 font-[family-name:var(--mono)] text-[9.5px] tracking-[0.08em] transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--white)]"
                  onClick={() => onSelectSlug(null)}
                  aria-label="Close case study"
                >
                  CLOSE ✕
                </button>
              </header>

              <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[var(--line)] px-7 pb-[22px] pt-7 max-[560px]:px-[18px]">
                <h3
                  id="case-study-title"
                  className="m-0 font-[family-name:var(--display)] text-[clamp(32px,4.5vw,58px)] font-medium leading-[0.96] tracking-[-0.055em]"
                >
                  {activeProject.title}
                </h3>
                <div
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Case study views"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "overview"}
                    onClick={() => setActiveTab("overview")}
                    className={`rounded-full border px-[15px] py-2.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] ${
                      activeTab === "overview"
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                        : "border-[var(--line)] bg-transparent"
                    }`}
                  >
                    01 Overview &amp; Specs
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "architecture"}
                    onClick={() => setActiveTab("architecture")}
                    className={`rounded-full border px-[15px] py-2.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] ${
                      activeTab === "architecture"
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                        : "border-[var(--line)] bg-transparent"
                    }`}
                  >
                    02 Architecture Explorer
                  </button>
                </div>
              </div>

              <div className="p-7 py-8 max-[560px]:px-[18px]">
                {activeTab === "overview" ? (
                  <div className="grid grid-cols-[0.95fr_1.15fr] items-start gap-[38px] max-[900px]:grid-cols-1">
                    <div className="grid gap-[22px]">
                      <div
                        className={`grid min-h-[300px] place-items-center p-6 sm:p-7 ${
                          VISUAL_BG[activeProject.mockup]
                        }`}
                      >
                        <BrowserMockup
                          key={activeProject.slug}
                          type={activeProject.mockup}
                          flat
                          interactive
                        />
                        <span className="mt-3 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] opacity-75">
                          Interactive NDA-safe simulation · Try controls inside preview
                        </span>
                      </div>

                      <div>
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          Scope &amp; Role
                        </span>
                        <p className="m-0 font-[family-name:var(--mono)] text-[11px] uppercase tracking-[0.06em] text-[var(--ink)]">
                          {activeProject.scope}
                        </p>
                      </div>

                      <div>
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          Technologies used
                        </span>
                        <div className="flex flex-wrap gap-[7px]">
                          {activeProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[var(--line)] px-3 py-1.5 font-[family-name:var(--mono)] text-[9px] uppercase"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-3.5 border-t border-[var(--line)] pt-[18px]">
                        <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--muted)]">
                          {activeProject.availabilityNote}
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href="#contact-form"
                            className="group inline-flex w-max items-center gap-[22px] rounded-full border border-[var(--acid)] bg-[var(--acid)] px-[17px] py-[13px] font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.05em] text-[var(--white)] transition-transform duration-250 hover:-translate-y-0.5"
                            onClick={() => onSelectSlug(null)}
                          >
                            Discuss this project{" "}
                            <ArrowIcon className="w-[18px] -rotate-45 transition-transform duration-250 group-hover:translate-x-[3px]" />
                          </a>
                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex w-max items-center gap-3 rounded-full border border-[var(--ink)] px-[17px] py-[13px] font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.05em] text-[var(--ink)] transition-colors duration-250 hover:bg-[var(--ink)] hover:text-[var(--white)]"
                            >
                              Visit live site{" "}
                              <ArrowIcon className="w-[18px] -rotate-45 transition-transform duration-250 group-hover:translate-x-[3px]" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-[22px]">
                      <div>
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          01 Overview
                        </span>
                        <p className="m-0 text-[14.5px] leading-[1.72] text-[var(--ink)]">
                          {activeProject.overview}
                        </p>
                      </div>
                      <div className="border-l-2 border-[var(--acid)] bg-[var(--soft)]/70 px-4 py-3.5">
                        <span className="mb-1.5 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          Outcome &amp; Business Impact
                        </span>
                        <p className="m-0 text-[14px] leading-[1.68] text-[var(--ink)]">
                          {activeProject.impact}
                        </p>
                      </div>
                      <div>
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          02 Problem being solved
                        </span>
                        <p className="m-0 text-[14px] leading-[1.7] text-[var(--ink)]">
                          {activeProject.problem}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
                        <div>
                          <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                            03 Target users
                          </span>
                          <p className="m-0 text-[14px] leading-[1.7] text-[var(--ink)]">
                            {activeProject.targetUsers}
                          </p>
                        </div>
                        <div>
                          <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                            04 My contribution
                          </span>
                          <p className="m-0 text-[14px] leading-[1.7] text-[var(--ink)]">
                            {activeProject.contribution}
                          </p>
                        </div>
                      </div>
                      <div>
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          05 Solution &amp; implementation
                        </span>
                        <p className="m-0 text-[14px] leading-[1.7] text-[var(--ink)]">
                          {activeProject.solution}
                        </p>
                      </div>
                      <div>
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          06 Key features
                        </span>
                        <ul className="m-0 grid gap-[7px] pl-[18px] text-[13.5px] leading-[1.6]">
                          {activeProject.features.map((feat) => (
                            <li key={feat}>{feat}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="mb-2 mt-0 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                      Click any step below to see how it works behind the scenes
                    </p>
                    <p className="mb-7 mt-0 max-w-[720px] text-[15px] leading-[1.7]">
                      {activeProject.architectureSummary}
                    </p>

                    <div
                      className="mb-6 flex flex-wrap items-center gap-3"
                      role="list"
                    >
                      {activeProject.architectureNodes.map((node, idx) => {
                        const isSelected = activeArchNode?.id === node.id;
                        return (
                          <div key={node.id} className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedArchNodeId(node.id)}
                              className={`grid min-w-[170px] gap-1 border px-5 py-4 text-left transition-colors duration-200 ${
                                isSelected
                                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                                  : "border-[var(--line)] bg-[var(--white)]"
                              }`}
                              aria-pressed={isSelected}
                            >
                              <span className="font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--acid)]">
                                {node.layer}
                              </span>
                              <strong className="font-[family-name:var(--display)] text-[16px] font-medium">
                                {node.label}
                              </strong>
                            </button>
                            {idx < activeProject.architectureNodes.length - 1 && (
                              <span
                                className="font-[family-name:var(--mono)] text-[var(--muted)]"
                                aria-hidden="true"
                              >
                                →
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {activeArchNode && (
                      <div className="border border-[var(--line)] bg-[var(--soft)] p-[22px]">
                        <span className="mb-2 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                          {activeArchNode.layer} · {activeArchNode.label}
                        </span>
                        <p className="m-0 text-[14px] leading-[1.7]">
                          {activeArchNode.detail}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <footer className="flex items-center justify-between border-t border-[var(--line)] px-7 py-4 max-[560px]:px-[18px]">
                <button
                  type="button"
                  className="rounded-full border border-[var(--line)] bg-transparent px-3 py-2 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] transition-colors hover:border-[var(--ink)]"
                  onClick={() => stepCaseStudy(-1)}
                >
                  ← Previous project
                </button>
                <span className="font-[family-name:var(--mono)] text-[10px] text-[var(--muted)]">
                  {activeIndex + 1} / {PROJECTS.length}
                </span>
                <button
                  type="button"
                  className="rounded-full border border-[var(--line)] bg-transparent px-3 py-2 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] transition-colors hover:border-[var(--ink)]"
                  onClick={() => stepCaseStudy(1)}
                >
                  Next project →
                </button>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
