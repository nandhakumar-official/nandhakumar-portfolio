"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LAB_DEMOS, type LabDemo, type LabNode } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";

export default function EngineeringLabSection() {
  const [activeDemoId, setActiveDemoId] = useState<string>(LAB_DEMOS[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    LAB_DEMOS[0].nodes[0].id
  );
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState<number>(0);

  const demo: LabDemo =
    LAB_DEMOS.find((d) => d.id === activeDemoId) ?? LAB_DEMOS[0];

  const activeNode: LabNode =
    demo.nodes.find((n) => n.id === selectedNodeId) ?? demo.nodes[0];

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
    }, 900);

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
          <p className="mb-0 mt-7 max-w-[540px] text-[14px] leading-[1.7] text-[#aaa6a0]">
            Click any node or simulate the request flow to explore how frontend
            interfaces, APIs, databases, and external services connect.
          </p>
        </div>
      </div>

      {/* Interactive Demo Tabs */}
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
                    : "border-white/20 bg-transparent text-[#d6d1c8]"
                }`}
              >
                <span className="text-[var(--acid)]">{item.number}</span>
                <strong className="font-normal">{item.title}</strong>
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={toggleSimulation}
            className={`inline-flex items-center gap-2 rounded-full border px-[15px] py-2.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] ${
              simulating
                ? "border-[var(--acid)] bg-[var(--acid)]"
                : "border-white/28 bg-transparent"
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
            className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-transparent px-[15px] py-2.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)]"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Interactive Architecture Workspace */}
      <div
        className="grid grid-cols-[1.55fr_0.75fr] border border-white/[0.18] max-[900px]:grid-cols-1"
        data-reveal
      >
        <div className="border-r border-white/[0.18] p-[22px] max-[900px]:border-b max-[900px]:border-r-0 max-[560px]:p-4">
          <div className="mb-[18px] flex flex-wrap justify-between gap-2.5 font-[family-name:var(--mono)] text-[9.5px] tracking-[0.06em] text-[#aaa6a0]">
            <span>{demo.subtitle}</span>
            <span className="text-[var(--acid)]">ILLUSTRATIVE DEMO</span>
          </div>

          {/* Desktop / Tablet Interactive SVG + Node Stage */}
          <div
            className="relative aspect-[800/320] w-full border border-white/10 bg-white/[0.02] max-[680px]:hidden"
            role="region"
            aria-label={demo.title}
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
                    {edge.label && (
                      <text
                        x={midX}
                        y={midY - 10}
                        textAnchor="middle"
                        fill={highlighted ? "#ff4d00" : "#8b8882"}
                        fontSize="10"
                        fontFamily="var(--mono)"
                      >
                        {edge.label}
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
                  className={`absolute grid min-w-[118px] -translate-x-1/2 -translate-y-1/2 gap-[3px] border px-[13px] py-2.5 text-left text-[var(--white)] transition-all duration-200 ${
                    isActiveOrPulse
                      ? "border-[var(--acid)] bg-[var(--acid)] opacity-100"
                      : isConnected
                        ? "border-[rgba(255,77,0,0.65)] bg-[#181818] opacity-100"
                        : "border-white/28 bg-[#181818] opacity-55"
                  }`}
                >
                  <span
                    className={`font-[family-name:var(--mono)] text-[7.5px] uppercase tracking-[0.08em] ${
                      isActiveOrPulse ? "text-white/85" : "text-[#aaa6a0]"
                    }`}
                  >
                    {node.sublabel}
                  </span>
                  <strong className="font-[family-name:var(--display)] text-[13px] font-medium">
                    {node.label}
                  </strong>
                </button>
              );
            })}
          </div>

          {/* Mobile Simplified Pipeline */}
          <div className="hidden gap-2 max-[680px]:grid">
            {demo.nodes.map((node, idx) => {
              const isSelected = node.id === activeNode.id;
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
                        isSelected ? "text-white/85" : "text-[#aaa6a0]"
                      }`}
                    >
                      {node.sublabel}
                    </span>
                    <strong className="font-[family-name:var(--display)] text-[15px] font-medium">
                      {node.label}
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

        {/* Right: Selected Component Inspector */}
        <aside className="flex flex-col justify-center p-7 max-[560px]:p-4" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${demo.id}-${activeNode.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="mb-3.5 flex justify-between gap-3 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--acid)]">
                <span>NODE INSPECTOR</span>
                <span>{activeNode.role}</span>
              </div>
              <h3 className="mb-1.5 mt-0 font-[family-name:var(--display)] text-[30px] font-medium tracking-[-0.04em] max-[560px]:text-[24px]">
                {activeNode.label}
              </h3>
              <p className="mb-[18px] mt-0 font-[family-name:var(--mono)] text-[10px] text-[#aaa6a0]">
                {activeNode.sublabel}
              </p>
              <p className="mb-[22px] mt-0 text-[13.5px] leading-[1.7] text-[#e7e3da]">
                {activeNode.explanation}
              </p>

              <div className="grid gap-1.5 border-b border-t border-white/[0.14] py-3.5">
                <span className="font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[#8b8882]">
                  Data flow
                </span>
                <strong className="font-[family-name:var(--mono)] text-[11px] font-normal">
                  {activeNode.io}
                </strong>
              </div>

              <div className="mt-[18px] grid gap-2.5">
                <span className="font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.09em] text-[#8b8882]">
                  Connected to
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
                        {target.label} →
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
