"use client";

import { useState } from "react";

export const CONTACT_INFO = {
  email: "nandhakumarchinnasami@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/nandhakumar-chinnasami/",
  githubUrl: "https://github.com/nandhakumar-official",
  whatsappUrl:
    "https://wa.me/916380229619?text=Hi%20Nandha%2C%20I%20visited%20your%20portfolio%20and%20would%20love%20to%20connect.",
} as const;

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.8 8.2c.2-.5.5-.5.8-.5h.4c.2 0 .4.1.5.5l.7 1.6c.1.3 0 .5-.2.7l-.6.7c.8 1.5 1.9 2.4 3.5 3l.6-.8c.2-.3.5-.3.8-.2l1.7.8c.3.1.4.3.4.6 0 .8-.4 1.5-1.1 1.9-.7.4-1.6.5-2.4.2-1.3-.4-2.8-1.2-4.3-2.7-1.2-1.2-2-2.6-2.3-3.6-.3-.9.1-1.7.5-2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 10.5V16M8 7.5v.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M12 10.5V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 19c-4.5 1.4-4.5-2.3-6.2-2.8m12.4 5.6v-3.5a3 3 0 0 0-.9-2.4c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13 13 0 0 0-7 0C5.6 1.6 4.4 2 4.4 2a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 2.9 9.2c0 5.2 3.2 6.4 6.2 6.7a3 3 0 0 0-.9 2.3v3.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SocialConnectPanel() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <aside
      className="flex flex-col gap-5 border border-white/[0.16] bg-white/[0.02] p-6 sm:p-7"
      data-reveal
      aria-label="Social and direct connect channels"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.14] pb-4">
        <span className="font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.12em] text-[var(--acid)]">
          DIRECT CONNECT
        </span>
        <span className="inline-flex items-center gap-2 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.08em] text-[#aaa6a0]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
          Open to work · 3 yrs exp
        </span>
      </div>

      <p className="m-0 text-[13px] leading-[1.7] text-[#aaa6a0]">
        Available for full-time roles &amp; select freelance projects. Connect
        directly on WhatsApp, email, or social channels below.
      </p>

      {/* Featured WhatsApp Redirect Card */}
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 border border-white/[0.18] bg-white/[0.03] p-4 transition-all duration-250 hover:border-[#25D366]/70 hover:bg-[#25D366]/[0.08]"
      >
        <div className="flex items-center gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#25D366]/40 bg-[#25D366]/15 text-[#25D366]">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <span className="block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.1em] text-[#25D366]">
              WhatsApp · Instant Chat
            </span>
            <strong className="mt-0.5 block font-[family-name:var(--display)] text-[17px] font-medium tracking-[-0.02em] text-[var(--white)]">
              Direct message on WhatsApp
            </strong>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-white/25 px-3 py-1.5 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-colors group-hover:border-[#25D366] group-hover:bg-[#25D366] group-hover:text-[var(--ink)]">
          Chat ↗
        </span>
      </a>

      {/* Email with Copy + Redirect */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-white/[0.14] bg-transparent p-4 transition-colors hover:border-white/30">
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          className="flex min-w-0 flex-1 items-center gap-3.5"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-[var(--acid)]">
            <MailIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <span className="block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.1em] text-[#8b8882]">
              Email
            </span>
            <strong className="mt-0.5 block truncate font-[family-name:var(--mono)] text-[11px] font-normal text-[var(--white)]">
              {CONTACT_INFO.email}
            </strong>
          </div>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#d6d1c8] transition-colors hover:border-[var(--acid)] hover:text-[var(--acid)]"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>

      {/* Social Links Grid (LinkedIn + GitHub) */}
      <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
        <a
          href={CONTACT_INFO.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between gap-4 border border-white/[0.14] p-4 transition-colors duration-250 hover:border-[var(--acid)] hover:bg-white/[0.03]"
        >
          <div className="flex items-center justify-between">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-[var(--white)] transition-colors group-hover:border-[var(--acid)] group-hover:text-[var(--acid)]">
              <LinkedInIcon className="h-4 w-4" />
            </span>
            <span className="font-[family-name:var(--mono)] text-[10px] text-[var(--acid)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </div>
          <div>
            <span className="block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.1em] text-[#8b8882]">
              LinkedIn
            </span>
            <strong className="mt-1 block truncate font-[family-name:var(--display)] text-[14px] font-medium text-[var(--white)]">
              NandhaKumar Chinnasami
            </strong>
          </div>
        </a>

        <a
          href={CONTACT_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between gap-4 border border-white/[0.14] p-4 transition-colors duration-250 hover:border-[var(--acid)] hover:bg-white/[0.03]"
        >
          <div className="flex items-center justify-between">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-[var(--white)] transition-colors group-hover:border-[var(--acid)] group-hover:text-[var(--acid)]">
              <GitHubIcon className="h-4 w-4" />
            </span>
            <span className="font-[family-name:var(--mono)] text-[10px] text-[var(--acid)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </div>
          <div>
            <span className="block font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.1em] text-[#8b8882]">
              GitHub
            </span>
            <strong className="mt-1 block truncate font-[family-name:var(--display)] text-[14px] font-medium text-[var(--white)]">
              nandhakumar-official
            </strong>
          </div>
        </a>
      </div>
    </aside>
  );
}
