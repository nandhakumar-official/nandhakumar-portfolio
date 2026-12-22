"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_MARQUEE_ITEMS, PROJECTS } from "@/data/portfolio";
import AboutSection from "./AboutSection";
import ContactForm from "./ContactForm";
import EngineeringLabSection from "./EngineeringLabSection";
import HeroOrbitalBackground from "./HeroOrbitalBackground";
import { ArrowIcon } from "./Icons";
import ProcessSection from "./ProcessSection";
import ScrollRail from "./ScrollRail";
import SectionLabel from "./SectionLabel";
import ServicesSection from "./ServicesSection";
import SocialConnectPanel, { CONTACT_INFO } from "./SocialConnectPanel";
import ToolboxSection from "./ToolboxSection";
import WorkSection from "./WorkSection";

gsap.registerPlugin(ScrollTrigger);

const RESUME_URL = "/Nandhakumar_Fullstack_Developer_Resume.pdf";
const RESUME_FILENAME = "Nandhakumar_Fullstack_Developer_Resume.pdf";

function PillButton({
  children,
  href,
  filled = false,
  download = false,
  darkOutline = false,
  external = false,
}: {
  children: React.ReactNode;
  href: string;
  filled?: boolean;
  download?: boolean | string;
  darkOutline?: boolean;
  external?: boolean;
}) {
  return (
    <a
      className={`group inline-flex w-max items-center gap-[22px] rounded-full border px-[17px] py-[13px] font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.05em] transition-all duration-250 hover:-translate-y-0.5 max-[560px]:gap-3 max-[560px]:px-[13px] max-[560px]:py-[11px] max-[560px]:text-[8px] ${
        filled
          ? "border-[var(--acid)] bg-[var(--acid)] text-[var(--white)]"
          : darkOutline
            ? "border-[var(--white)] text-[var(--white)]"
            : "border-current"
      }`}
      href={href}
      download={download === true ? "" : download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
      <ArrowIcon
        className={`w-[18px] transition-transform duration-250 ${
          download
            ? "rotate-90 group-hover:translate-y-[2px]"
            : "-rotate-45 group-hover:translate-x-[3px]"
        }`}
      />
    </a>
  );
}

export default function PortfolioPage({
  ready = true,
  skipIntro = false,
}: {
  ready?: boolean;
  skipIntro?: boolean;
}) {
  const pageRef = useRef<HTMLElement>(null);
  const heroRevealedRef = useRef(false);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(
    null
  );

  const openProjectByAnchor = (anchor: string) => {
    const targetProject = PROJECTS.find((p) => `#${p.id}` === anchor);
    const el = document.querySelector<HTMLElement>(anchor);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (targetProject) {
      setSelectedProjectSlug(targetProject.slug);
    }
  };

  // Hero entrance synchronized with CinematicLoader reveal
  useEffect(() => {
    if (!pageRef.current) return;

    const heroTargets = [
      ".hero-kicker",
      ".hero-line > span",
      ".hero-bottom > *",
      ".hero-orbital-background",
    ];

    const clearHeroStyles = () => {
      gsap.set(heroTargets, { clearProps: "transform,opacity" });
    };

    if (
      skipIntro ||
      heroRevealedRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      clearHeroStyles();
      ScrollTrigger.refresh();
      return;
    }

    if (!ready) {
      const ctx = gsap.context(() => {
        gsap.set(".hero-kicker", { y: 20, opacity: 0 });
        gsap.set(".hero-line > span", { yPercent: 110 });
        gsap.set(".hero-bottom > *", { y: 24, opacity: 0 });
        gsap.set(".hero-orbital-background", { scale: 0.9, opacity: 0 });
      }, pageRef);

      return () => ctx.revert();
    }

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        delay: 0.12,
        defaults: { ease: "power4.out" },
        onComplete: () => {
          heroRevealedRef.current = true;
          ScrollTrigger.refresh();
        },
      });
      intro
        .fromTo(
          ".hero-kicker",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".hero-line > span",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.05, stagger: 0.08, clearProps: "transform" },
          "-=0.45"
        )
        .fromTo(
          ".hero-bottom > *",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.65"
        )
        .fromTo(
          ".hero-orbital-background",
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.0, clearProps: "transform,opacity" },
          "-=0.95"
        );
    }, pageRef);

    return () => {
      ctx.revert();
      if (heroRevealedRef.current) {
        clearHeroStyles();
      }
    };
  }, [ready, skipIntro]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.to(".scroll-progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: pageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 52,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, index) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".services-grid", start: "top 80%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
        const visual = card.querySelector(".project-visual");
        if (!visual) return;
        gsap.from(visual, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.15,
          ease: "power4.inOut",
          scrollTrigger: { trigger: card, start: "top 80%", once: true },
        });
      });

      gsap.to(".contact-title", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={pageRef} id="top">
      <div className="fixed left-0 right-0 top-0 z-[110] h-[2px]" aria-hidden="true">
        <span className="scroll-progress-bar block h-full w-full origin-left scale-x-0 bg-[var(--acid)]" />
      </div>
      <ScrollRail />

      {/* PRESERVED HERO SECTION */}
      <section
        className="hero-section relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[var(--line)] px-[4vw] pb-[42px] pt-[128px] max-[900px]:min-h-[800px] max-[900px]:px-[22px] max-[900px]:pb-[30px] max-[900px]:pt-[110px] max-[560px]:min-h-[730px]"
        aria-labelledby="hero-title"
      >
        <div className="hero-grid" aria-hidden="true" />
        <HeroOrbitalBackground />
        <div className="hero-kicker relative z-[2] flex justify-between font-[family-name:var(--mono)] text-[10px] uppercase leading-[1.5] tracking-[0.1em]">
          <span>Full Stack Developer · MERN</span>
          <span className="text-right max-[900px]:hidden">
            Based in India · Open to work
          </span>
        </div>
        <div
          className="relative z-[2] my-auto py-[5vh] font-[family-name:var(--display)] text-[clamp(66px,11.1vw,168px)] font-semibold leading-[0.78] tracking-[-0.075em] max-[900px]:text-[clamp(55px,15vw,110px)] max-[900px]:leading-[0.86] max-[560px]:text-[16vw]"
          id="hero-title"
        >
          <div className="hero-line overflow-hidden">
            <span className="block">I BUILD</span>
          </div>
          <div className="hero-line overflow-hidden pl-[15vw] italic text-[var(--acid)] max-[900px]:pl-[8vw]">
            <span className="block">DIGITAL</span>
          </div>
          <div className="hero-line overflow-hidden text-right max-[900px]:text-left">
            <span className="block">EXPERIENCES.</span>
          </div>
        </div>
        <div className="hero-bottom relative z-[2] grid grid-cols-[1fr_auto_1fr] items-end gap-7 max-[900px]:grid-cols-[1fr_auto] max-[560px]:grid-cols-1">
          <div className="max-w-[450px] max-[900px]:max-w-[390px]">
            <p className="m-0 text-[clamp(14px,1.2vw,18px)] leading-[1.65] max-[900px]:text-[13px]">
              I turn complex ideas into digital products that feel simple. From
              thoughtful interfaces to reliable backend systems, I enjoy
              building things that work beautifully and make sense to use.
            </p>
            <div className="mt-6 flex flex-wrap gap-[9px] max-[560px]:gap-[7px]">
              <PillButton href="#work" filled>
                View my work
              </PillButton>
              <PillButton href={RESUME_URL} download={RESUME_FILENAME}>
                Download resume
              </PillButton>
            </div>
          </div>
          <a
            className="grid h-[72px] w-[72px] place-items-center rounded-full border border-[var(--ink)] transition-all duration-300 hover:translate-y-1 hover:border-[var(--acid)] hover:bg-[var(--acid)] hover:text-[var(--white)] max-[900px]:h-[58px] max-[900px]:w-[58px] max-[560px]:hidden"
            href="#about"
            aria-label="Explore portfolio"
          >
            <ArrowIcon className="w-[26px] rotate-90" />
          </a>
          <div className="flex items-center gap-3.5 justify-self-end font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.09em] max-[900px]:hidden">
            <span className="h-px w-[42px] bg-[var(--ink)]" />
            Scroll to explore
          </div>
        </div>
      </section>

      <div className="overflow-x-clip">
        <div
          className="scale-[1.02] -rotate-[1.4deg] overflow-hidden bg-[var(--ink)] py-[17px] text-[var(--white)]"
          aria-label="Technology stack"
        >
          <div className="marquee-track flex w-max items-center gap-[35px] font-[family-name:var(--mono)] text-[12px] tracking-[0.08em]">
            {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex items-center gap-[35px] whitespace-nowrap"
                >
                  {item}
                  <i className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--acid)]" />
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* 01 ABOUT */}
      <AboutSection />

      {/* 02 WHAT I DO */}
      <ServicesSection onOpenProjectByAnchor={openProjectByAnchor} />

      {/* 03 SELECTED WORK */}
      <WorkSection
        selectedSlug={selectedProjectSlug}
        onSelectSlug={setSelectedProjectSlug}
      />

      {/* 04 ENGINEERING LAB */}
      <EngineeringLabSection />

      {/* 05 PROCESS */}
      <ProcessSection />

      {/* 06 TOOLBOX */}
      <ToolboxSection onOpenProjectByAnchor={openProjectByAnchor} />

      {/* 07 CONTACT */}
      <section
        className="contact-section relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[var(--ink)] px-[5vw] pb-[38px] pt-[140px] text-[var(--white)] max-[900px]:min-h-0 max-[900px]:px-[22px] max-[900px]:pb-[96px] max-[900px]:pt-[100px]"
        id="contact"
      >
        <div className="contact-orb" aria-hidden="true" />
        <SectionLabel
          number="07"
          title="Contact"
          lineClassName="bg-[var(--white)]"
          className="relative z-[2] mb-8"
          reveal
        />
        <p
          className="relative z-[2] font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.12em]"
          data-reveal
        >
          Open to full-time roles &amp; select freelance projects
        </p>
        <h2 className="contact-title relative z-[2] my-[35px] mb-10 w-[112%] whitespace-nowrap font-[family-name:var(--display)] text-[clamp(58px,9vw,138px)] font-medium leading-[0.8] tracking-[-0.075em] max-[900px]:w-full max-[900px]:whitespace-normal max-[900px]:text-[clamp(44px,13vw,96px)] max-[560px]:my-9 max-[560px]:mb-12 max-[560px]:text-[15vw]">
          HAVE AN IDEA?
          <br />
          <em className="text-[var(--acid)]">
            LET’S MAKE
            <br />
            SOMETHING GREAT.
          </em>
        </h2>
        <p
          className="relative z-[2] mb-[25px] mt-0 max-w-[570px] font-[family-name:var(--body)] text-[13px] leading-[1.7] text-[#aaa6a0]"
          data-reveal
        >
          Have something interesting in mind? A product to build, a problem to
          solve or an opportunity to create something meaningful? I’d love to
          hear about it.
        </p>
        <div className="relative z-[2] flex flex-wrap gap-2.5" data-reveal>
          <PillButton href="#contact-form" filled>
            Start a conversation
          </PillButton>
          <PillButton href={CONTACT_INFO.whatsappUrl} darkOutline external>
            Chat on WhatsApp
          </PillButton>
        </div>
        <div className="relative z-[2] my-[65px] mb-[90px] grid grid-cols-[minmax(0,1.05fr)_minmax(320px,0.85fr)] items-start gap-[clamp(40px,6vw,96px)] max-[900px]:grid-cols-1 max-[560px]:my-[55px] max-[560px]:mb-[95px] max-[560px]:gap-[48px]">
          <ContactForm />
          <SocialConnectPanel />
        </div>
        <div className="absolute bottom-[38px] left-[5vw] right-[5vw] flex justify-between font-[family-name:var(--mono)] text-[9px] uppercase text-[#8b8882] max-[560px]:bottom-[25px] max-[560px]:left-[22px] max-[560px]:right-[22px]">
          <span className="max-[560px]:hidden">
            Developer by craft. Creator by instinct.
          </span>
          <span>© 2026 Nandhakumar Chinnasami · Built with intent</span>
        </div>
      </section>
    </main>
  );
}
