"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TOOLBOX_GROUPS, type ToolItem } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import TechLogo from "./TechLogo";

type ToolboxSectionProps = {
  onOpenProjectByAnchor?: (anchor: string) => void;
};

export default function ToolboxSection({
  onOpenProjectByAnchor,
}: ToolboxSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTool, setSelectedTool] = useState<ToolItem>(
    TOOLBOX_GROUPS[0].items[0]
  );

  const visibleGroups =
    selectedCategory === "all"
      ? TOOLBOX_GROUPS
      : TOOLBOX_GROUPS.filter((g) => g.id === selectedCategory);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchor: string
  ) => {
    if (anchor.startsWith("#project-") && onOpenProjectByAnchor) {
      e.preventDefault();
      onOpenProjectByAnchor(anchor);
    }
  };

  return (
    <section className="bg-[var(--soft)] py-[30px]" id="toolbox">
      <div className="px-[6vw] py-[140px] max-[900px]:px-[22px] max-[900px]:py-[100px]">
        <SectionLabel number="06" title="Toolbox" reveal />

        <div
          className="mt-[90px] grid grid-cols-[1.4fr_0.6fr] items-end gap-[5vw] max-[900px]:grid-cols-1"
          data-reveal
        >
          <div>
            <p className="mb-6 mt-0 font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
              My creative toolkit
            </p>
            <h2 className="m-0 font-[family-name:var(--display)] text-[clamp(50px,6.5vw,96px)] font-medium leading-[0.98] tracking-[-0.065em] max-[560px]:text-[clamp(38px,10.5vw,64px)]">
              The right tools.
              <br />
              <em className="font-normal text-[var(--acid)]">
                No technology theatre.
              </em>
            </h2>
          </div>
          <p className="mb-2 mt-0 max-w-[380px] text-[15px] leading-[1.75] text-[#45423c] [text-wrap:pretty]">
            I choose tools to solve problems, build reliable products and bring
            ideas to life. Select any technology below to see how I apply it.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-12 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter tools by category"
          data-reveal
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full border px-[15px] py-[9px] font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] ${
              selectedCategory === "all"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                : "border-[var(--line)] bg-transparent"
            }`}
          >
            All ({TOOLBOX_GROUPS.reduce((acc, g) => acc + g.items.length, 0)})
          </button>
          {TOOLBOX_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === group.id}
              onClick={() => {
                setSelectedCategory(group.id);
                setSelectedTool(group.items[0]);
              }}
              className={`rounded-full border px-[15px] py-[9px] font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] ${
                selectedCategory === group.id
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                  : "border-[var(--line)] bg-transparent"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div
          className="mt-12 grid gap-[34px] max-[560px]:mt-[38px]"
          data-reveal
        >
          {visibleGroups.map((group) => (
            <div
              className="grid grid-cols-[minmax(150px,0.25fr)_1fr] items-start gap-[30px] max-[900px]:grid-cols-1 max-[900px]:gap-3"
              key={group.id}
            >
              <p className="mb-0 mt-5 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em] text-[var(--muted)] max-[900px]:mt-0">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => {
                  const isSelected = selectedTool.name === item.name;
                  return (
                    <button
                      type="button"
                      key={item.name}
                      onMouseEnter={() => setSelectedTool(item)}
                      onFocus={() => setSelectedTool(item)}
                      onClick={() => setSelectedTool(item)}
                      aria-pressed={isSelected}
                      className={`group inline-flex items-center gap-3 rounded-full border px-[22px] py-3.5 font-[family-name:var(--display)] text-[clamp(16px,1.65vw,23px)] transition-colors duration-250 max-[560px]:gap-2.5 max-[560px]:px-4 max-[560px]:py-2.5 ${
                        isSelected
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                          : item.accent
                            ? "border-[var(--acid)] bg-[var(--acid)] text-[var(--white)] hover:border-[var(--ink)] hover:bg-[var(--ink)]"
                            : "border-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--white)]"
                      }`}
                    >
                      {/* Left side holds steady — no movement */}
                      <span className="shrink-0">
                        <TechLogo
                          name={item.name}
                          className="h-[19px] w-[19px] max-[560px]:h-4 max-[560px]:w-4"
                        />
                      </span>

                      {/* Right side rolls bottom-to-top on hover */}
                      <span className="relative inline-flex overflow-hidden leading-[1.15]">
                        <span className="inline-block whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                          {item.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 inline-block translate-y-full whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                        >
                          {item.name}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Technology Use-Case & Project Links */}
        <div
          className="mt-[42px] border border-[var(--line)] bg-[var(--paper)] px-7 py-6 max-[560px]:p-5"
          aria-live="polite"
          data-reveal
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTool.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-between gap-6"
            >
              <div className="flex max-w-[650px] items-start gap-4 max-[560px]:flex-col max-[560px]:gap-3">
                <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--soft)] text-[var(--ink)]">
                  <TechLogo name={selectedTool.name} className="h-5 w-5" />
                </div>
                <div>
                  <span className="mb-1.5 block font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] text-[var(--acid)]">
                    PRACTICAL USE CASE · {selectedTool.name}
                  </span>
                  <p className="m-0 text-sm leading-[1.65]">
                    {selectedTool.useCase}
                  </p>
                </div>
              </div>
              <div className="grid gap-2">
                <span className="font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  Used in
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedTool.projects.map((project) => (
                    <a
                      key={`${selectedTool.name}-${project.anchor}`}
                      href={project.anchor}
                      onClick={(e) => handleLinkClick(e, project.anchor)}
                      className="rounded-full border border-[var(--ink)] px-3 py-[7px] font-[family-name:var(--mono)] text-[9.5px] transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--white)]"
                    >
                      {project.title} ↗
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mb-0 mt-[35px] font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em]">
          Currently deepening: System design &amp; testing
        </p>
      </div>
    </section>
  );
}
