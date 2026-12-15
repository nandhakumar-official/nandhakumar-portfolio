"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROCESS_STAGES } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";

export default function ProcessSection() {
  const [expandedStage, setExpandedStage] = useState<string | null>("01");

  const toggleStage = (number: string) => {
    setExpandedStage((current) => (current === number ? null : number));
  };

  return (
    <section
      className="bg-[var(--acid)] px-[6vw] py-[140px] text-[var(--white)] max-[900px]:px-[22px] max-[900px]:py-[100px]"
      id="process"
    >
      <SectionLabel
        number="05"
        title="Process"
        lineClassName="bg-[var(--white)]"
        numberClassName="text-[var(--ink)]"
        reveal
      />

      <div className="mt-[95px] grid grid-cols-[0.8fr_1.2fr] gap-[8vw] max-[900px]:grid-cols-1">
        <div data-reveal>
          <p className="mb-6 mt-0 font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] text-white/70">
            How ideas become real
          </p>
          <h2 className="m-0 font-[family-name:var(--display)] text-[clamp(52px,6vw,90px)] font-medium leading-[0.98] tracking-[-0.065em] max-[560px]:text-[clamp(38px,11vw,64px)]">
            From “what if?”
            <br />
            to <em className="font-normal text-[var(--ink)]">“it’s live.”</em>
          </h2>
          <p className="mb-0 mt-[30px] max-w-[390px] text-[13px] leading-[1.7] text-[rgba(17,17,17,0.7)]">
            Every good digital product starts with a question. The rest is
            thoughtful execution. Select any stage to see what happens and what
            is delivered.
          </p>
        </div>

        <div>
          {PROCESS_STAGES.map((stage, idx) => {
            const isOpen = expandedStage === stage.number;
            return (
              <div
                className={`border-t border-[rgba(16,16,16,0.35)] ${idx === PROCESS_STAGES.length - 1
                    ? "border-b border-[rgba(16,16,16,0.35)]"
                    : ""
                  }`}
                data-reveal
                key={stage.number}
              >
                <button
                  type="button"
                  className="grid w-full grid-cols-[50px_0.55fr_1fr_24px] items-start gap-x-6 gap-y-2 border-0 bg-transparent py-7 text-left max-[900px]:grid-cols-[36px_0.6fr_1fr_20px] max-[560px]:grid-cols-[30px_1fr_20px] max-[560px]:gap-x-3"
                  onClick={() => toggleStage(stage.number)}
                  aria-expanded={isOpen}
                  aria-controls={`process-detail-${stage.number}`}
                >
                  <span className="font-[family-name:var(--mono)] text-[9px]">
                    {stage.number}
                  </span>
                  <h3 className="m-0 font-[family-name:var(--display)] text-[25px] font-medium max-[560px]:text-[22px]">
                    {stage.title}
                  </h3>
                  <p className="m-0 text-[12.5px] leading-[1.7] text-[rgba(16,16,16,0.78)] max-[560px]:col-start-2 max-[560px]:row-start-2">
                    {stage.summary}
                  </p>
                  <span
                    className="text-right font-[family-name:var(--mono)] text-[16px] text-[var(--ink)] max-[560px]:col-start-3 max-[560px]:row-start-1"
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`process-detail-${stage.number}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-3 gap-6 pb-7 pl-[74px] max-[900px]:grid-cols-1 max-[900px]:pl-0">
                        <div>
                          <span className="mb-2 block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--ink)]">
                            What happens
                          </span>
                          <p className="m-0 text-[12px] leading-[1.65] text-[rgba(16,16,16,0.85)]">
                            {stage.whatHappens}
                          </p>
                        </div>
                        <div>
                          <span className="mb-2 block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--ink)]">
                            What to expect
                          </span>
                          <p className="m-0 text-[12px] leading-[1.65] text-[rgba(16,16,16,0.85)]">
                            {stage.clientExpectation}
                          </p>
                        </div>
                        <div>
                          <span className="mb-2 block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--ink)]">
                            Deliverables
                          </span>
                          <ul className="m-0 grid gap-1 pl-4 text-[12px] leading-[1.65] text-[rgba(16,16,16,0.85)]">
                            {stage.deliverables.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
