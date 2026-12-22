"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  EDUCATION_DETAILS,
  INTERNSHIP_EXPERIENCE,
  SPOKEN_LANGUAGES,
  WORK_EXPERIENCE,
  type ExperienceEntry,
} from "@/data/portfolio";
import CustomCursor from "./CustomCursor";
import DotMatrixAvatar from "./DotMatrixAvatar";
import { ArrowIcon } from "./Icons";
import ScrollRail from "./ScrollRail";
import SectionLabel from "./SectionLabel";

function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="border-t border-[var(--line)] py-10 max-[560px]:py-8">
      <div className="grid grid-cols-[minmax(180px,0.42fr)_1fr] items-start gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-5">
        <div>
          <span className="font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] text-[var(--acid)]">
            {entry.number} / {entry.type}
          </span>
          <h3 className="mb-0 mt-2 font-[family-name:var(--display)] text-[clamp(28px,3.2vw,42px)] font-medium leading-[1.02] tracking-[-0.045em] text-[var(--ink)]">
            {entry.company}
          </h3>
          <p className="mb-0 mt-2 text-[14px] font-medium text-[var(--ink)]">
            {entry.role}
          </p>
          <p className="mb-0 mt-2 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
            {entry.period}
          </p>
          <span className="mt-3 inline-block rounded-full border border-[var(--line)] bg-[var(--soft)] px-3 py-1 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--ink)]">
            {entry.duration}
          </span>
        </div>

        <div>
          <p className="mb-0 text-[15.5px] leading-[1.7] text-[var(--ink)]">
            {entry.summary}
          </p>

          <ul className="mt-6 grid list-none gap-3 border-t border-[var(--line)] p-0 pt-5">
            {entry.highlights.map((item) => (
              <li
                key={item}
                className="relative pl-5 text-[14.5px] leading-[1.72] text-[#43403a]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[9px] h-[5px] w-[5px] rounded-full bg-[var(--acid)]"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {entry.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--line)] px-3 py-1 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.06em] text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function AboutDetailPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <CustomCursor />
      <ScrollRail />

      {/* Sticky Editorial Navigation Header */}
      <header className="sticky top-0 z-[100] flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[rgba(242,239,232,0.92)] px-[4vw] py-4 backdrop-blur-[10px] max-[560px]:px-[22px]">
        <Link
          href="/"
          className="flex-none font-[family-name:var(--display)] text-[22px] font-bold tracking-[-0.06em]"
        >
          NK<span className="text-[var(--acid)]">.</span>
        </Link>

        <nav className="flex items-center gap-3" aria-label="About page navigation">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--white)]"
          >
            <ArrowIcon className="w-[15px] rotate-180" />
            Back to Portfolio
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--acid)] bg-[var(--acid)] px-4 py-2 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-transform duration-200 hover:-translate-y-0.5 max-[560px]:hidden"
          >
            Let’s Talk
            <ArrowIcon className="w-[15px] -rotate-45" />
          </Link>
        </nav>
      </header>

      <main>
        {/* Hero Dossier Header */}
        <section className="px-[6vw] pb-20 pt-16 max-[900px]:px-[22px] max-[900px]:pb-14 max-[900px]:pt-12">
          <SectionLabel number="01" title="About // Full Profile" />

          <div className="mt-14 grid grid-cols-[1.25fr_0.75fr] items-center gap-[5vw] max-[900px]:mt-10 max-[900px]:grid-cols-1 max-[900px]:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-5 font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--acid)]">
                Nandhakumar Chinnasami · Tamil Nadu, India
              </p>
              <h1 className="m-0 font-[family-name:var(--display)] text-[clamp(44px,6.4vw,92px)] font-medium leading-[0.95] tracking-[-0.065em]">
                Engineering products from{" "}
                <em className="font-normal text-[var(--acid)]">
                  design to deployment.
                </em>
              </h1>
              <p className="mb-0 mt-7 max-w-[580px] text-[16px] leading-[1.78] tracking-[-0.005em] text-[#43403a] [text-wrap:pretty]">
                I’m a{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  Frontend and Full Stack Developer
                </strong>{" "}
                with 3 years of experience building production{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  healthcare SaaS
                </strong>{" "}
                products — turning complex operational requirements into fast,
                accessible interfaces backed by reliable MERN systems.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-3 rounded-full border border-[var(--ink)] bg-[var(--ink)] px-5 py-3 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Explore Selected Work
                  <ArrowIcon className="w-[16px] -rotate-45" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-3 rounded-full border border-[var(--line)] px-5 py-3 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] transition-colors hover:border-[var(--acid)] hover:text-[var(--acid)]"
                >
                  Start a conversation
                  <ArrowIcon className="w-[16px] -rotate-45" />
                </Link>
                <a
                  href="/Nandhakumar_Fullstack_Developer_Resume.pdf"
                  download="Nandhakumar_Fullstack_Developer_Resume.pdf"
                  className="inline-flex items-center gap-3 rounded-full border border-[var(--ink)] px-5 py-3 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--acid)] hover:bg-[var(--acid)] hover:text-[var(--white)]"
                >
                  Download resume
                  <ArrowIcon className="w-[16px] rotate-90" />
                </a>
              </div>
            </motion.div>

            {/* Right: Dot-Matrix Person Avatar Dossier Frame */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto w-full max-w-[360px] border border-[var(--line)] bg-[var(--white)]/60 p-5"
            >
              <div className="mb-3 flex items-center justify-between font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                <span>FULL STACK · MERN</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--acid)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]"
                  />
                  OPEN TO WORK
                </span>
              </div>
              <DotMatrixAvatar size="lg" />
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-3.5 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em]">
                <div>
                  <span className="block text-[var(--muted)]">Experience</span>
                  <span className="mt-1 block text-[var(--ink)]">
                    3 Years · Full Stack
                  </span>
                </div>
                <div>
                  <span className="block text-[var(--muted)]">Languages</span>
                  <span className="mt-1 block text-[var(--ink)]">
                    English, Tamil
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Work Experience & Internship */}
        <section className="px-[6vw] pb-20 max-[900px]:px-[22px] max-[900px]:pb-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.12em] text-[var(--acid)]">
                Experience Timeline
              </span>
              <h2 className="m-0 mt-2 font-[family-name:var(--display)] text-[clamp(34px,4.5vw,58px)] font-medium leading-[0.98] tracking-[-0.055em]">
                Work &amp; Internship.
              </h2>
            </div>
            <span className="font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--muted)]">
              Aug 2023 – Aug 2026
            </span>
          </div>

          <div className="border-b border-[var(--line)]">
            {WORK_EXPERIENCE.map((entry) => (
              <ExperienceCard key={entry.id} entry={entry} />
            ))}
            {INTERNSHIP_EXPERIENCE.map((entry) => (
              <ExperienceCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>

        {/* College & Languages */}
        <section
          className="bg-[var(--ink)] px-[6vw] py-20 text-[var(--white)] max-[900px]:px-[22px] max-[900px]:py-14"
          id="education"
        >
          <div className="grid grid-cols-[1.15fr_0.85fr] gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-10">
            {/* College / Education */}
            <div className="border border-white/[0.14] bg-white/[0.02] p-7 sm:p-9">
              <span className="font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.12em] text-[var(--acid)]">
                03 / Education
              </span>
              <h2 className="mb-0 mt-3 font-[family-name:var(--display)] text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.06] tracking-[-0.045em]">
                {EDUCATION_DETAILS.degree}
              </h2>
              <p className="mb-0 mt-2.5 text-[14.5px] text-[#d6d1c8]">
                {EDUCATION_DETAILS.institution} · {EDUCATION_DETAILS.university}
              </p>
              <p className="mb-0 mt-1.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[#8b8882]">
                {EDUCATION_DETAILS.period}
              </p>

              <p className="mb-0 mt-6 text-[13.5px] leading-[1.75] text-[#aaa6a0]">
                {EDUCATION_DETAILS.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.12] pt-5">
                {EDUCATION_DETAILS.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/20 px-3 py-1 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.06em] text-[#d6d1c8]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Spoken Languages & Next Action */}
            <div className="flex flex-col justify-between gap-6 border border-white/[0.14] bg-white/[0.02] p-7 sm:p-9">
              <div>
                <span className="font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.12em] text-[var(--acid)]">
                  04 / Languages &amp; Base
                </span>
                <h2 className="mb-0 mt-3 font-[family-name:var(--display)] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.06] tracking-[-0.045em]">
                  Communication.
                </h2>
                <div className="mt-6 grid gap-3">
                  {SPOKEN_LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between border-b border-white/[0.12] pb-3"
                    >
                      <span className="font-[family-name:var(--display)] text-[20px] font-medium">
                        {lang.name}
                      </span>
                      <span className="font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em] text-[#aaa6a0]">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.12] pt-6">
                <p className="mb-4 mt-0 text-[13px] leading-[1.65] text-[#aaa6a0]">
                  Open to full-time frontend / full-stack engineering roles and
                  select product collaborations.
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-3 rounded-full border border-[var(--acid)] bg-[var(--acid)] px-5 py-3 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Get in touch
                  <ArrowIcon className="w-[16px] -rotate-45" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
