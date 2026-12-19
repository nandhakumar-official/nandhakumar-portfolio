"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LAB_DEMOS, type LabDemo, type LabNode } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";

type ViewMode = "client" | "developer";

export default function EngineeringLabSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("client");
  const [activeDemoId, setActiveDemoId] = useState<string>(LAB_DEMOS[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    LAB_DEMOS[0].nodes[0].id
  );
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState<number>(0);

  const isClient = viewMode === "client";

  const demo: LabDemo =
    LAB_DEMOS.find((d) => d.id === activeDemoId) ?? LAB_DEMOS[0];

  const activeNode: LabNode =
    demo.nodes.find((n) => n.id === selectedNodeId) ?? demo.nodes[0];

  const activeStepIndex = demo.flowSequence.indexOf(activeNode.id);
  const displayStepNumber =
    activeStepIndex >= 0
      ? String(activeStepIndex + 1).padStart(2, "0")
      : "01";
  const totalSteps = String(demo.flowSequence.length).padStart(2, "0");

  const handleSelectDemo = (nextDemo: LabDemo) => {
    setSimulating(false);
    setSimStep(0);
    setActiveDemoId(nextDemo.id);
    setSelectedNodeId(nextDemo.nodes[0].id);
  };

  const handleReset = () => {
    setSimulating(false);
    setSimStep(0);
    setSelectedNodeId(demo.nodes[0].id);
  };

  useEffect(() => {
    if (!simulating) return;

    const timer = window.setInterval(() => {
      setSimStep((prev) => {
        const next = (prev + 1) % demo.flowSequence.length;
        setSelectedNodeId(demo.flowSequence[next]);
        return next;
      });
    }, 1800);

    return () => window.clearInterval(timer);
  }, [simulating, demo.flowSequence]);

  const toggleSimulation = () => {
    if (simulating) {
      setSimulating(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const next = (simStep + 1) % demo.flowSequence.length;
      setSimStep(next);
      setSelectedNodeId(demo.flowSequence[next]);
      return;
    }
    setSimStep(0);
    setSelectedNodeId(demo.flowSequence[0]);
    setSimulating(true);
  };

  const nodeMap = new Map(demo.nodes.map((node) => [node.id, node]));

  const isEdgeHighlighted = (fromId: string, toId: string) =>
    fromId === activeNode.id || toId === activeNode.id;

  const isNodeConnected = (nodeId: string) =>
    nodeId === activeNode.id || activeNode.connections.includes(nodeId);

  return (
    <section
      className="bg-[#111111] px-[6vw] py-[140px] text-[var(--white)] max-[900px]:px-[22px] max-[900px]:py-[100px]"
      id="lab"
    >
      <div
        className="mb-12 grid grid-cols-[0.5fr_1.25fr] gap-y-11 max-[900px]:grid-cols-1 max-[900px]:gap-9"
        data-reveal
      >
        <div>
          <SectionLabel
            number="04"
            title="Engineering Lab"
            lineClassName="bg-[var(--white)]"
          />
          <p className="mb-0 mt-[18px] font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--acid)]">
            {demo.disclaimer}
          </p>
        </div>
        <div>
          <h2 className="m-0 font-[family-name:var(--display)] text-[clamp(48px,6.5vw,96px)] font-medium leading-[0.96] tracking-[-0.065em] max-[900px]:text-[clamp(48px,12vw,80px)]">
            Inside the
            <br />
            <em className="font-normal text-[var(--acid)]">architecture.</em>
          </h2>
          <p className="mb-0 mt-7 max-w-[590px] text-[15.5px] leading-[1.78] text-[#d6d1c8] [text-wrap:pretty]">
            Great software feels effortless on screen because dozens of quiet
            checks run behind it. Pick a scenario below and click any step—or
            switch between{" "}
            <span className="font-medium text-[var(--white)]">
              Simple (Client)
            </span>{" "}
            and{" "}
            <span className="font-medium text-[var(--white)]">
              Technical (Dev)
            </span>{" "}
            views—to see how every piece fits together.
          </p>
        </div>
      </div>

      {/* Interactive Demo Tabs + Audience Lens & Flow Controls */}
      <div
        className="mb-7 flex flex-wrap items-center justify-between gap-4"
        data-reveal
      >
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Architecture demonstrations"
        >
          {LAB_DEMOS.map((item) => {
            const isActive = item.id === demo.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectDemo(item)}
                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-[11px] font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.06em] transition-colors duration-200 ${
                  isActive
                    ? "border-[var(--white)] bg-[var(--white)] text-[var(--ink)]"
                    : "border-white/20 bg-transparent text-[#d6d1c8] hover:border-white/45"
                }`}
              >
                <span className="text-[var(--acid)]">{item.number}</span>
                <strong className="font-normal">
                  {isClient ? item.clientTitle : item.title}
                </strong>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-full border border-white/25 bg-white/[0.03] p-0.5"
            role="group"
            aria-label="Choose explanation view"
          >
            <button
              type="button"
              onClick={() => setViewMode("client")}
              aria-pressed={isClient}
              className={`rounded-full px-3.5 py-2 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em] transition-colors ${
                isClient
                  ? "bg-[var(--white)] text-[var(--ink)]"
                  : "bg-transparent text-[#c8c3ba] hover:text-[var(--white)]"
              }`}
            >
              Simple · Client
            </button>
            <button
              type="button"
              onClick={() => setViewMode("developer")}
              aria-pressed={!isClient}
              className={`rounded-full px-3.5 py-2 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em] transition-colors ${
                !isClient
                  ? "bg-[var(--acid)] text-[var(--white)]"
                  : "bg-transparent text-[#c8c3ba] hover:text-[var(--white)]"
              }`}
            >
              Technical · Dev
            </button>
          </div>

          <button
            type="button"
            onClick={toggleSimulation}
            className={`inline-flex items-center gap-2 rounded-full border px-[15px] py-2.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-colors ${
              simulating
                ? "border-[var(--acid)] bg-[var(--acid)]"
                : "border-white/28 bg-transparent hover:border-white/55"
            }`}
          >
            <i
              className={`h-1.5 w-1.5 rounded-full ${
                simulating ? "bg-[var(--white)]" : "bg-[var(--acid)]"
              }`}
              aria-hidden="true"
            />
            <span>{simulating ? "Pause flow" : "Animate flow"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-transparent px-[15px] py-2.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-colors hover:border-white/55"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Interactive Architecture Workspace */}
      <div
        className="grid grid-cols-[1.45fr_0.85fr] border border-white/[0.18] max-[960px]:grid-cols-1"
        data-reveal
      >
        <div className="border-r border-white/[0.18] p-[22px] max-[960px]:border-b max-[960px]:border-r-0 max-[560px]:p-4">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5 font-[family-name:var(--mono)] text-[9.5px] tracking-[0.06em] text-[#c8c3ba]">
            <span>{isClient ? demo.clientSubtitle : demo.subtitle}</span>
            <span className="text-[var(--acid)]">
              {isClient ? "CLIENT-FRIENDLY VIEW" : "DEVELOPER ARCHITECTURE"}
            </span>
          </div>

          {/* Everyday Context Strip */}
          <div className="mb-4 flex items-start gap-2.5 border border-white/12 bg-white/[0.03] px-3.5 py-2.5">
            <span
              aria-hidden="true"
              className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--acid)]"
            />
            <p className="m-0 text-[13px] leading-[1.6] text-[#e7e3da]">
              {demo.realWorldExample}
            </p>
          </div>

          {/* Desktop / Tablet Interactive SVG + Node Stage */}
          <div
            className="relative aspect-[800/320] w-full border border-white/10 bg-white/[0.02] max-[680px]:hidden"
            role="region"
            aria-label={isClient ? demo.clientTitle : demo.title}
          >
            <svg
              viewBox="0 0 800 320"
              className="block h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="lab-grid-pattern"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="800" height="320" fill="url(#lab-grid-pattern)" />

              {demo.edges.map((edge) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;

                const highlighted = isEdgeHighlighted(edge.from, edge.to);
                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2;
                const pathD = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
                const edgeText = isClient
                  ? (edge.clientLabel ?? edge.label)
                  : edge.label;

                return (
                  <g key={edge.id}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={highlighted ? "#ff4d00" : "rgba(255,255,255,0.22)"}
                      strokeWidth={highlighted ? 2 : 1.2}
                      strokeDasharray={highlighted ? "none" : "4 4"}
                    />
                    {highlighted && (
                      <motion.circle
                        r="4"
                        fill="#ff4d00"
                        initial={{ offsetDistance: "0%" }}
                        animate={{
                          cx: [from.x, midX, to.x],
                          cy: [from.y, midY, to.y],
                        }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    )}
                    {edgeText && (
                      <text
                        x={midX}
                        y={midY - 10}
                        textAnchor="middle"
                        fill={highlighted ? "#ff4d00" : "#a8a39a"}
                        fontSize="10"
                        fontFamily="var(--mono)"
                      >
                        {edgeText}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {demo.nodes.map((node) => {
              const isSelected = node.id === activeNode.id;
              const isConnected = isNodeConnected(node.id);
              const flowIndex = demo.flowSequence.indexOf(node.id);
              const isSimActive = simulating && simStep === flowIndex;
              const isActiveOrPulse = isSelected || isSimActive;
              const stepTag =
                flowIndex >= 0
                  ? String(flowIndex + 1).padStart(2, "0")
                  : undefined;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setSimulating(false);
                    setSelectedNodeId(node.id);
                  }}
                  style={{
                    left: `${(node.x / 800) * 100}%`,
                    top: `${(node.y / 320) * 100}%`,
                  }}
                  aria-pressed={isSelected}
                  className={`absolute grid min-w-[122px] -translate-x-1/2 -translate-y-1/2 gap-[3px] border px-[13px] py-2.5 text-left text-[var(--white)] transition-all duration-200 ${
                    isActiveOrPulse
                      ? "border-[var(--acid)] bg-[var(--acid)] opacity-100"
                      : isConnected
                        ? "border-[rgba(255,77,0,0.65)] bg-[#181818] opacity-100"
                        : "border-white/28 bg-[#181818] opacity-60 hover:opacity-90"
                  }`}
                >
                  <span
                    className={`font-[family-name:var(--mono)] text-[7.5px] uppercase tracking-[0.08em] ${
                      isActiveOrPulse ? "text-white/90" : "text-[#b6b1a8]"
                    }`}
                  >
                    {stepTag ? `${stepTag} · ` : ""}
                    {isClient ? node.clientSublabel : node.sublabel}
                  </span>
                  <strong className="font-[family-name:var(--display)] text-[13px] font-medium">
                    {isClient ? node.clientLabel : node.label}
                  </strong>
                </button>
              );
            })}
          </div>

          {/* Mobile Simplified Pipeline */}
          <div className="hidden gap-2 max-[680px]:grid">
            {demo.nodes.map((node, idx) => {
              const isSelected = node.id === activeNode.id;
              const stepTag = String(idx + 1).padStart(2, "0");
              return (
                <div key={node.id} className="grid justify-items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSimulating(false);
                      setSelectedNodeId(node.id);
                    }}
                    aria-pressed={isSelected}
                    className={`grid w-full gap-0.5 border px-3.5 py-3 text-left text-[var(--white)] ${
                      isSelected
                        ? "border-[var(--acid)] bg-[var(--acid)]"
                        : "border-white/25 bg-[#181818]"
                    }`}
                  >
                    <span
                      className={`font-[family-name:var(--mono)] text-[8px] uppercase ${
                        isSelected ? "text-white/90" : "text-[#b6b1a8]"
                      }`}
                    >
                      {stepTag} ·{" "}
                      {isClient ? node.clientSublabel : node.sublabel}
                    </span>
                    <strong className="font-[family-name:var(--display)] text-[15px] font-medium">
                      {isClient ? node.clientLabel : node.label}
                    </strong>
                  </button>
                  {idx < demo.nodes.length - 1 && (
                    <span
                      className="font-[family-name:var(--mono)] text-[12px] text-[var(--acid)]"
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Dual-Audience Component Inspector */}
        <aside
          className="flex flex-col justify-center p-7 max-[560px]:p-4"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${demo.id}-${activeNode.id}-${viewMode}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="mb-3 flex flex-wrap justify-between gap-2 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
                <span>
                  STEP {displayStepNumber} / {totalSteps}
                </span>
                <span>{isClient ? activeNode.clientRole : activeNode.role}</span>
              </div>

              <h3 className="mb-1 mt-0 font-[family-name:var(--display)] text-[28px] font-medium leading-[1.08] tracking-[-0.04em] max-[560px]:text-[24px]">
                {isClient ? activeNode.clientLabel : activeNode.label}
              </h3>

              <p className="mb-4 mt-0 font-[family-name:var(--mono)] text-[10px] text-[#b6b1a8]">
                {isClient
                  ? `${activeNode.clientSublabel} · ${activeNode.label} (${activeNode.sublabel})`
                  : `${activeNode.sublabel} · ${activeNode.clientLabel}`}
              </p>

              {isClient ? (
                <>
                  <p className="mb-4 mt-0 text-[14.5px] leading-[1.72] text-[#f2efe8] [text-wrap:pretty]">
                    {activeNode.clientExplanation}
                  </p>

                  <div className="mb-4 border-l-2 border-[var(--acid)] bg-white/[0.03] px-3.5 py-2.5">
                    <span className="mb-1 block font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[var(--acid)]">
                      Why this matters
                    </span>
                    <p className="m-0 text-[13px] leading-[1.6] text-[#e7e3da]">
                      {activeNode.clientBenefit}
                    </p>
                  </div>

                  <div className="mb-4 grid gap-1 border-b border-t border-white/[0.14] py-3">
                    <span className="font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[#9b968e]">
                      What happens here
                    </span>
                    <strong className="font-[family-name:var(--mono)] text-[11px] font-normal text-[#f2efe8]">
                      {activeNode.clientIo}
                    </strong>
                  </div>

                  <div className="border border-white/12 bg-white/[0.02] p-3.5">
                    <div className="mb-1.5 flex items-center justify-between gap-2 font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[#b6b1a8]">
                      <span>For Developers · Technical spec</span>
                      <span className="text-[var(--acid)]">
                        {activeNode.sublabel}
                      </span>
                    </div>
                    <p className="mb-2 mt-0 text-[12.5px] leading-[1.6] text-[#c8c3ba]">
                      {activeNode.explanation}
                    </p>
                    <p className="m-0 font-[family-name:var(--mono)] text-[10px] text-[#9b968e]">
                      {activeNode.io}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <p className="mb-4 mt-0 text-[14px] leading-[1.72] text-[#f2efe8] [text-wrap:pretty]">
                    {activeNode.explanation}
                  </p>

                  <div className="mb-4 grid gap-1 border-b border-t border-white/[0.14] py-3">
                    <span className="font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[#9b968e]">
                      Data flow
                    </span>
                    <strong className="font-[family-name:var(--mono)] text-[11px] font-normal text-[#f2efe8]">
                      {activeNode.io}
                    </strong>
                  </div>

                  <div className="border border-white/12 bg-white/[0.02] p-3.5">
                    <span className="mb-1.5 block font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[var(--acid)]">
                      In plain English (For Clients)
                    </span>
                    <p className="mb-1.5 mt-0 text-[13px] leading-[1.6] text-[#e7e3da]">
                      {activeNode.clientExplanation}
                    </p>
                    <p className="m-0 text-[12px] leading-[1.55] text-[#b6b1a8]">
                      {activeNode.clientBenefit}
                    </p>
                  </div>
                </>
              )}

              <div className="mt-[18px] grid gap-2.5">
                <span className="font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[#9b968e]">
                  {isClient ? "Next & connected steps" : "Connected to"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeNode.connections.map((connId) => {
                    const target = nodeMap.get(connId);
                    if (!target) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => {
                          setSimulating(false);
                          setSelectedNodeId(connId);
                        }}
                        className="rounded-full border border-white/24 bg-transparent px-[11px] py-1.5 font-[family-name:var(--mono)] text-[9px] text-[var(--white)] transition-colors hover:border-[var(--acid)] hover:text-[var(--acid)]"
                      >
                        {isClient ? target.clientLabel : target.label} →
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </section>
  );
}
