"use client";

import { useState } from "react";

const HEALTHCARE_I18N = {
  EN: {
    kicker: "PATIENT REGISTRATION",
    stepTitles: [
      "Let’s get you checked in.",
      "Pick your clinic slot.",
      "Confirm prepayment.",
    ],
    fields: ["Full name", "Date of birth", "Language", "Mobile number"],
    summary: ["Appointment", "Thu, 10:30 AM", "$40 due today"],
    slot: "Dr. Meera · General Care · 10:30 AM",
    payLabel: "Stripe Prepayment · Ready",
  },
  ES: {
    kicker: "REGISTRO DE PACIENTE",
    stepTitles: [
      "Comencemos su registro.",
      "Elija su horario.",
      "Confirmar prepago.",
    ],
    fields: ["Nombre completo", "Fecha de nac.", "Idioma", "Teléfono móvil"],
    summary: ["Cita médica", "Jue, 10:30 AM", "$40 hoy"],
    slot: "Dra. Meera · Consulta · 10:30 AM",
    payLabel: "Prepago Stripe · Listo",
  },
  TA: {
    kicker: "நோயாளர் பதிவு",
    stepTitles: [
      "உங்கள் பதிவைத் தொடங்கலாம்.",
      "நேரத்தைத் தேர்ந்தெடுக்கவும்.",
      "முன்பணம் செலுத்தவும்.",
    ],
    fields: ["முழு பெயர்", "பிறந்த தேதி", "மொழி", "கைபேசி எண்"],
    summary: ["நியமனம்", "வியாழன், 10:30 AM", "$40 இன்று"],
    slot: "மரு. மீரா · பொது சிகிச்சை · 10:30 AM",
    payLabel: "Stripe கட்டணம் · தயார்",
  },
} as const;

const KNOWLEDGE_SAMPLES = [
  {
    query: "What is our clinic onboarding checklist?",
    answer:
      "Verify clinic origin URL, upload branding assets, and configure Stripe prepayment rules before invite links go live.",
    source: "Onboarding_SOP.pdf · Page 4",
    docs: ["Onboarding_SOP.pdf", "API_Spec.md", "FAQ_Guide.docx"],
  },
  {
    query: "How are uploaded documents indexed?",
    answer:
      "Files are parsed into semantic chunks, embedded into vector storage, and retrieved with source page references.",
    source: "Architecture_Notes.md · Section 2",
    docs: ["Onboarding_SOP.pdf", "Architecture_Notes.md", "Security.pdf"],
  },
] as const;

const PHOTO_STORIES = [
  { label: "WEDDINGS · PEOPLE · STORIES", heading: "Moments,\nheld forever." },
  { label: "EDITORIAL · PORTRAITS", heading: "Light,\nshaped quietly." },
  { label: "CINEMA · WEDDING FILMS", heading: "Frames,\nin motion." },
] as const;

export default function BrowserMockup({
  type,
  tilted = "left",
  flat = false,
  interactive = false,
}: {
  type: string;
  tilted?: "left" | "right";
  flat?: boolean;
  interactive?: boolean;
}) {
  const [hcStep, setHcStep] = useState<0 | 1 | 2>(0);
  const [hcLang, setHcLang] = useState<"EN" | "ES" | "TA">("EN");
  const [tokenValid, setTokenValid] = useState(true);
  const [reverseRoute, setReverseRoute] = useState(false);
  const [kbIndex, setKbIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);

  const rotationClass = flat
    ? "rotate-0 w-full"
    : tilted === "right"
      ? "rotate-[2.5deg]"
      : "-rotate-[2.5deg]";

  const t = HEALTHCARE_I18N[hcLang];
  const kb = KNOWLEDGE_SAMPLES[kbIndex];
  const photo = PHOTO_STORIES[photoIndex];

  return (
    <div
      className={`w-[min(580px,95%)] overflow-hidden rounded-[10px] border border-[rgba(16,16,16,0.45)] bg-[var(--white)] text-[var(--ink)] shadow-[22px_30px_0_rgba(16,16,16,0.12)] transition-all duration-600 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:rotate-0 group-hover:scale-[1.025] group-hover:shadow-[10px_14px_0_rgba(16,16,16,0.18)] max-[560px]:w-full ${rotationClass}`}
    >
      {/* Browser Top Chrome */}
      <div className="flex h-[34px] items-center gap-[5px] border-b border-[var(--line)] px-3">
        <i className="h-1.5 w-1.5 rounded-full bg-[var(--ink)] opacity-25" />
        <i className="h-1.5 w-1.5 rounded-full bg-[var(--ink)] opacity-25" />
        <i className="h-1.5 w-1.5 rounded-full bg-[var(--ink)] opacity-25" />

        {interactive && type === "healthcare" ? (
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTokenValid(true)}
              className={`rounded-full border px-2 py-0.5 font-[family-name:var(--mono)] text-[7px] uppercase ${tokenValid
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                  : "border-[var(--line)] text-[var(--muted)]"
                }`}
            >
              Valid Domain + Token
            </button>
            <button
              type="button"
              onClick={() => setTokenValid(false)}
              className={`rounded-full border px-2 py-0.5 font-[family-name:var(--mono)] text-[7px] uppercase ${!tokenValid
                  ? "border-[var(--acid)] bg-[var(--acid)] text-[var(--white)]"
                  : "border-[var(--line)] text-[var(--muted)]"
                }`}
            >
              Blocked Origin
            </button>
          </div>
        ) : (
          <span className="ml-auto font-[family-name:var(--mono)] text-[6.5px] text-[var(--muted)]">
            {type === "healthcare"
              ? "client-domain/intake?token=•••"
              : `nandha.build/${type}`}
          </span>
        )}
      </div>

      {/* 01 Healthcare SaaS */}
      {type === "healthcare" &&
        (!tokenValid && interactive ? (
          <div className="grid min-h-[300px] place-items-center bg-[#181818] p-7 text-center text-[var(--white)]">
            <div className="max-w-[340px]">
              <span className="inline-block rounded-full border border-[var(--acid)] px-2.5 py-1 font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.1em] text-[var(--acid)]">
                403 · BACKEND ACCESS REJECTED
              </span>
              <h4 className="mb-2 mt-4 font-[family-name:var(--display)] text-[22px] font-medium leading-tight">
                Unauthorized domain or invalid token.
              </h4>
              <p className="m-0 font-[family-name:var(--mono)] text-[10px] leading-[1.6] text-[#aaa6a0]">
                The intake form only opens when launched from an authorized
                client domain with a verified session token.
              </p>
              <button
                type="button"
                onClick={() => setTokenValid(true)}
                className="mt-5 rounded-full bg-[var(--acid)] px-4 py-2 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--white)]"
              >
                Restore Valid Token →
              </button>
            </div>
          </div>
        ) : (
          <div className="grid min-h-[330px] grid-cols-[25%_1fr] max-[900px]:min-h-[240px] max-[560px]:min-h-[180px] max-[560px]:grid-cols-[29%_1fr]">
            <aside className="border-r border-[var(--line)] bg-[#f0eee8] px-3.5 py-[25px] max-[560px]:px-2 max-[560px]:py-3.5">
              <strong className="mb-[44px] block font-[family-name:var(--display)] text-[18px] max-[560px]:mb-[22px]">
                care.
              </strong>
              {(["01 Patient", "02 Appointment", "03 Payment"] as const).map(
                (label, idx) =>
                  interactive ? (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setHcStep(idx as 0 | 1 | 2)}
                      className={`mb-[13px] block w-full border-0 bg-transparent p-0 text-left font-[family-name:var(--mono)] text-[8px] transition-colors ${hcStep === idx
                          ? "font-medium text-[var(--acid)]"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                        }`}
                    >
                      {label}
                    </button>
                  ) : (
                    <span
                      key={label}
                      className={`mb-[15px] block font-[family-name:var(--mono)] text-[7px] max-[560px]:text-[5px] ${idx === 0 ? "text-[var(--acid)]" : "text-[var(--muted)]"
                        }`}
                    >
                      {label}
                    </span>
                  )
              )}

              {interactive && (
                <div className="mt-8 flex flex-wrap gap-1 border-t border-[var(--line)] pt-3">
                  {(["EN", "ES", "TA"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setHcLang(code)}
                      className={`rounded border px-1.5 py-0.5 font-[family-name:var(--mono)] text-[7px] ${hcLang === code
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--white)]"
                          : "border-[var(--line)] text-[var(--muted)]"
                        }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              )}
            </aside>

            <div className="p-7 max-[900px]:p-[18px] max-[560px]:p-3.5">
              <div className="font-[family-name:var(--mono)] text-[7px] tracking-[0.08em] text-[var(--acid)]">
                {t.kicker}
              </div>
              <h4 className="mb-5 mt-[9px] font-[family-name:var(--display)] text-[clamp(19px,2.3vw,32px)] leading-none tracking-[-0.05em]">
                {t.stepTitles[hcStep]}
              </h4>
              <div className="mb-[25px] grid grid-cols-3 gap-[5px]">
                {[0, 1, 2].map((bar) => (
                  <i
                    key={bar}
                    className={`h-[3px] ${bar <= (interactive ? hcStep : 1)
                        ? "bg-[var(--acid)]"
                        : "bg-[var(--soft)]"
                      }`}
                  />
                ))}
              </div>

              {hcStep === 0 && (
                <div className="grid grid-cols-2 gap-2.5">
                  {t.fields.map((label) => (
                    <span
                      key={label}
                      className="border border-[var(--line)] p-2.5 font-[family-name:var(--mono)] text-[7px] text-[var(--muted)]"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}

              {hcStep === 1 && (
                <div className="grid gap-2">
                  <div className="border border-[var(--acid)] bg-[#fff6f2] p-3 font-[family-name:var(--mono)] text-[8px]">
                    {t.slot}
                  </div>
                  <div className="border border-[var(--line)] p-3 font-[family-name:var(--mono)] text-[8px] text-[var(--muted)]">
                    OCR ID Verified · PDF Ready
                  </div>
                </div>
              )}

              {hcStep === 2 && (
                <div className="grid gap-2">
                  <div className="border border-[var(--line)] p-3 font-[family-name:var(--mono)] text-[8px]">
                    {t.payLabel}
                  </div>
                  <div className="border border-[#276445]/40 bg-[#e2f5e9] p-3 font-[family-name:var(--mono)] text-[8px] text-[#276445]">
                    ✓ Prepayment Token Confirmed
                  </div>
                </div>
              )}

              <div className="mt-3.5 flex justify-between bg-[var(--ink)] p-3 font-[family-name:var(--mono)] text-[7px] text-[var(--white)]">
                <b>{t.summary[0]}</b>
                <span>{t.summary[1]}</span>
                <span>{t.summary[2]}</span>
              </div>
            </div>
          </div>
        ))}

      {/* 02 Acting Driver */}
      {type === "travel" && (
        <div className="relative grid min-h-[330px] grid-cols-1 bg-[#f6f1e8] p-[25px] max-[900px]:min-h-[240px] max-[560px]:min-h-[180px] max-[560px]:p-[15px]">
          <div className="route-map absolute inset-0 flex items-center justify-around font-[family-name:var(--mono)] text-[7px] text-[var(--muted)]">
            <span>{reverseRoute ? "Kanyakumari" : "Erode"}</span>
            <i className="h-[45px] w-[42%] rounded-[50%] border-t-2 border-dashed border-[var(--acid)]" />
            <span>{reverseRoute ? "Erode" : "Kanyakumari"}</span>
          </div>
          <div className="relative ml-auto w-[58%] border border-[var(--line)] bg-[var(--white)] p-[22px] shadow-[10px_12px_0_rgba(17,17,17,0.1)] max-[560px]:w-[72%] max-[560px]:p-3">
            <div className="font-[family-name:var(--mono)] text-[7px] tracking-[0.08em] text-[var(--acid)]">
              BOOK A TRUSTED DRIVER
            </div>
            <h4 className="mb-5 mt-[9px] font-[family-name:var(--display)] text-[clamp(19px,2.3vw,34px)] leading-none tracking-[-0.05em]">
              Where should your car go?
            </h4>
            <label className="mt-[9px] block border border-[var(--line)] p-2 font-[family-name:var(--mono)] text-[6px] text-[var(--muted)]">
              Pickup{" "}
              <b className="mt-1 block text-[var(--ink)]">
                {reverseRoute
                  ? "Kanyakumari, Tamil Nadu"
                  : "Erode, Tamil Nadu"}
              </b>
            </label>
            <label className="mt-[9px] block border border-[var(--line)] p-2 font-[family-name:var(--mono)] text-[6px] text-[var(--muted)]">
              Destination{" "}
              <b className="mt-1 block text-[var(--ink)]">
                {reverseRoute
                  ? "Erode, Tamil Nadu"
                  : "Kanyakumari, Tamil Nadu"}
              </b>
            </label>
            <div className="mt-[11px] flex items-center gap-2 font-[family-name:var(--mono)] text-[6px]">
              <i className="grid h-6 w-6 place-items-center rounded-full bg-[var(--acid)] not-italic text-[var(--white)]">
                NK
              </i>
              <span>
                <b className="block">Gokul</b> Verified driver
              </span>
              {interactive ? (
                <button
                  type="button"
                  onClick={() => setReverseRoute((r) => !r)}
                  className="ml-auto rounded-full border border-[var(--acid)] px-2 py-0.5 text-[7px] text-[var(--acid)]"
                >
                  Swap route ⇄
                </button>
              ) : (
                <strong className="ml-auto text-[var(--acid)] max-[560px]:hidden">
                  View trip →
                </strong>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 03 KnowledgeBase AI */}
      {type === "knowledge" && (
        <div className="block min-h-[330px] bg-[#f7f6ff] p-7 text-left max-[900px]:min-h-[240px] max-[560px]:min-h-[180px] max-[560px]:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-[family-name:var(--mono)] text-[7px] tracking-[0.08em] text-[var(--acid)]">
              KNOWLEDGEBASE AI · COMING SOON
            </span>
            <span className="rounded-full border border-[var(--line)] bg-[var(--white)] px-2 py-0.5 font-[family-name:var(--mono)] text-[6.5px] uppercase text-[var(--muted)]">
              RAG WORKSPACE
            </span>
          </div>

          <h4 className="mb-4 mt-0 font-[family-name:var(--display)] text-[clamp(19px,2.2vw,30px)] leading-none tracking-[-0.04em]">
            Ask your docs anything.
          </h4>

          <div className="mb-3.5 flex flex-wrap gap-1.5">
            {kb.docs.map((doc) => (
              <span
                key={doc}
                className="rounded-full border border-[var(--line)] bg-[var(--white)] px-2.5 py-1 font-[family-name:var(--mono)] text-[6.5px] text-[var(--ink)]"
              >
                {doc}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border border-[var(--ink)] bg-[var(--white)] py-1.5 pl-3 pr-1.5 font-[family-name:var(--mono)] text-[7.5px]">
            <span className="truncate pr-2">{kb.query}</span>
            {interactive ? (
              <button
                type="button"
                onClick={() =>
                  setKbIndex((idx) => (idx + 1) % KNOWLEDGE_SAMPLES.length)
                }
                className="shrink-0 bg-[var(--ink)] px-2.5 py-2 text-[7px] text-[var(--white)] transition-colors hover:bg-[var(--acid)]"
              >
                TRY NEXT PROMPT
              </button>
            ) : (
              <b className="shrink-0 bg-[var(--ink)] px-2.5 py-2 text-[var(--white)]">
                ASK AI
              </b>
            )}
          </div>

          <div className="mt-3.5 border border-[var(--line)] bg-[var(--white)] p-3.5">
            <div className="mb-1.5 flex items-center justify-between font-[family-name:var(--mono)] text-[6.5px] uppercase tracking-[0.08em]">
              <span className="inline-flex items-center gap-1.5 text-[var(--acid)]">
                <i className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
                GROUNDED ANSWER
              </span>
              <span className="text-[var(--muted)]">{kb.source}</span>
            </div>
            <p className="m-0 text-[10.5px] leading-[1.55] text-[var(--ink)] max-[560px]:text-[9.5px]">
              {kb.answer}
            </p>
          </div>
        </div>
      )}

      {/* 04 Nigazh Photography */}
      {type === "photography" && (
        <div className="photography-ui relative block min-h-[330px] text-[var(--white)] max-[900px]:min-h-[240px] max-[560px]:min-h-[180px]">
          <nav className="flex justify-between px-[22px] py-[18px] font-[family-name:var(--mono)] text-[6px]">
            <strong className="tracking-[0.2em]">NIGAZH</strong>
            {interactive ? (
              <div className="flex gap-2">
                {["Stories", "Portraits", "Films"].map((tab, idx) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    className={`border-0 bg-transparent p-0 text-[7px] ${photoIndex === idx
                        ? "text-[var(--acid)] underline"
                        : "text-white/75"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            ) : (
              <span>Stories&nbsp;&nbsp; Films&nbsp;&nbsp; Contact</span>
            )}
          </nav>
          <div className="px-[35px] pb-5 pt-[42px] max-[560px]:p-[18px]">
            <span className="font-[family-name:var(--mono)] text-[6px] tracking-[0.1em]">
              {photo.label}
            </span>
            <h4 className="mb-6 mt-3.5 max-w-[340px] whitespace-pre-line font-[family-name:var(--display)] text-[clamp(34px,5vw,66px)] font-normal leading-none tracking-[-0.05em] max-[560px]:text-[24px]">
              {photo.heading}
            </h4>
            <b className="font-[family-name:var(--mono)] text-[6px] tracking-[0.1em]">
              VIEW STORIES ↗
            </b>
          </div>
          <div className="absolute bottom-5 right-5 flex gap-1.5">
            <i className="h-[55px] w-[42px] border border-white/40 bg-[linear-gradient(145deg,#d5b39e,#503126)] max-[560px]:h-[35px] max-[560px]:w-[25px]" />
            <i className="h-[55px] w-[42px] border border-white/40 bg-[linear-gradient(145deg,#73806c,#252a25)] max-[560px]:h-[35px] max-[560px]:w-[25px]" />
            <i className="h-[55px] w-[42px] border border-white/40 bg-[linear-gradient(145deg,#c7a366,#4d321f)] max-[560px]:h-[35px] max-[560px]:w-[25px]" />
          </div>
        </div>
      )}
    </div>
  );
}
