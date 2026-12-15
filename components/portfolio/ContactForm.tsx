"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowIcon } from "./Icons";
import { CONTACT_INFO } from "./SocialConnectPanel";

type FormValues = {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
  website: string;
};

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

function buildMailtoHref(values: FormValues, inquiryLabel: string) {
  const subject = encodeURIComponent(
    `Portfolio Inquiry (${inquiryLabel || "General"}) — ${values.name.trim() || "Visitor"}`
  );
  const body = encodeURIComponent(
    [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Inquiry Type: ${inquiryLabel || values.inquiryType}`,
      "",
      values.message.trim(),
    ].join("\n")
  );
  return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
}

type FieldName = keyof Omit<FormValues, "website">;
type FieldErrors = Partial<Record<FieldName, string>>;
type SubmitState = "idle" | "submitting" | "success" | "error";

type ToastNotice = {
  id: number;
  variant: "success" | "error";
  badge: string;
  title: string;
  detail: string;
};

type SubmittedSummary = {
  name: string;
  email: string;
  inquiryLabel: string;
  message: string;
};

function ContactToast({
  notice,
  onDismiss,
}: {
  notice: ToastNotice | null;
  onDismiss: () => void;
}) {
  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          key={notice.id}
          initial={{ opacity: 0, y: -18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          role={notice.variant === "error" ? "alert" : "status"}
          aria-live={notice.variant === "error" ? "assertive" : "polite"}
          className={`fixed left-4 right-4 top-20 z-[110] overflow-hidden border bg-[#121210]/95 p-4 text-[var(--paper)] shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:left-auto sm:right-6 sm:top-24 sm:w-[396px] ${
            notice.variant === "success"
              ? "border-[#25D366]/45"
              : "border-[#ff8066]/60"
          }`}
        >
          <div className="flex items-start gap-3.5">
            <span
              className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
                notice.variant === "success"
                  ? "border-[#25D366]/55 bg-[#25D366]/10 text-[#25D366]"
                  : "border-[#ff8066]/60 bg-[#ff8066]/10 text-[#ff8066]"
              }`}
              aria-hidden="true"
            >
              {notice.variant === "success" ? (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <motion.path
                    d="M5 12.5 9.5 17 19 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.38, delay: 0.08, ease: "easeOut" }}
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path
                    d="M12 8v5m0 3.5v.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    notice.variant === "success"
                      ? "bg-[#25D366]"
                      : "bg-[#ff8066]"
                  }`}
                  aria-hidden="true"
                />
                <span className="font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.12em] text-[#9b968e]">
                  {notice.badge}
                </span>
              </div>
              <p className="mb-0 mt-1 font-[family-name:var(--display)] text-[17px] font-medium leading-tight tracking-[-0.02em] text-[var(--white)]">
                {notice.title}
              </p>
              <p className="mb-0 mt-1 break-words text-[12px] leading-[1.5] text-[#aaa6a0]">
                {notice.detail}
              </p>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/15 font-[family-name:var(--mono)] text-[11px] text-[#9b968e] transition-colors hover:border-white/40 hover:text-[var(--white)]"
            >
              ×
            </button>
          </div>

          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 6, ease: "linear" }}
            style={{ transformOrigin: "left center" }}
            className={`absolute bottom-0 left-0 right-0 h-[2px] ${
              notice.variant === "success" ? "bg-[#25D366]" : "bg-[#ff8066]"
            }`}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const initialValues: FormValues = {
  name: "",
  email: "",
  inquiryType: "",
  message: "",
  website: "",
};

const inquiryOptions = [
  {
    value: "full-time",
    label: "Full-time opportunity",
    hint: "Product or engineering team role",
  },
  {
    value: "freelance",
    label: "Freelance project",
    hint: "Scoped build or contract engagement",
  },
  {
    value: "website",
    label: "Website development",
    hint: "Editorial, brand, or marketing site",
  },
  {
    value: "web-app",
    label: "Web application",
    hint: "Full-stack MERN or Next.js build",
  },
  {
    value: "collaboration",
    label: "Collaboration",
    hint: "Design-engineering partnership",
  },
  {
    value: "other",
    label: "Something else",
    hint: "General inquiry or introduction",
  },
] as const;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.inquiryType) errors.inquiryType = "Please select an inquiry type.";
  if (!values.message.trim()) {
    errors.message = "Please tell me a little about your project.";
  }
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitError, setSubmitError] = useState("");
  const [submittedSummary, setSubmittedSummary] =
    useState<SubmittedSummary | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dropdownOpen]);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "website" && errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (submitState === "error") {
      setSubmitState("idle");
      setSubmitError("");
    }
  };

  const selectedOption = inquiryOptions.find(
    (opt) => opt.value === values.inquiryType
  );

  const completedCount = [
    values.name.trim(),
    values.email.trim(),
    values.inquiryType,
    values.message.trim(),
  ].filter(Boolean).length;

  const openDropdown = () => {
    const currentIdx = inquiryOptions.findIndex(
      (opt) => opt.value === values.inquiryType
    );
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setDropdownOpen(true);
  };

  const selectOption = (value: string) => {
    updateField("inquiryType", value);
    setDropdownOpen(false);
  };

  const handleDropdownKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!dropdownOpen) {
        openDropdown();
      } else {
        setHighlightedIndex((prev) => (prev + 1) % inquiryOptions.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!dropdownOpen) {
        openDropdown();
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + inquiryOptions.length) % inquiryOptions.length
        );
      }
    } else if (event.key === "Enter" || event.key === " ") {
      if (dropdownOpen) {
        event.preventDefault();
        selectOption(inquiryOptions[highlightedIndex].value);
      }
    } else if (event.key === "Tab" && dropdownOpen) {
      setDropdownOpen(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    // Honeypot check: silently succeed for bots without consuming submission quota
    if (values.website.trim().length > 0) {
      setSubmitState("success");
      return;
    }

    setSubmitState("submitting");
    setSubmitError("");
    try {
      if (!WEB3FORMS_ACCESS_KEY) {
        throw new Error(
          "Form delivery key isn’t configured yet. You can still send this message directly via email or WhatsApp below."
        );
      }

      const inquiryLabel = selectedOption?.label ?? values.inquiryType;
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio Inquiry (${inquiryLabel}) — ${values.name.trim()}`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          inquiry_type: inquiryLabel,
          message: values.message.trim(),
        }),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Your message couldn’t be sent right now."
        );
      }
      const trimmedName = values.name.trim();
      const trimmedEmail = values.email.trim();
      setSubmittedSummary({
        name: trimmedName,
        email: trimmedEmail,
        inquiryLabel,
        message: values.message.trim(),
      });
      setSubmitState("success");
      setToast({
        id: Date.now(),
        variant: "success",
        badge: "DISPATCHED // DELIVERED",
        title: "Inquiry sent successfully!",
        detail: `Thanks, ${trimmedName}. Your ${inquiryLabel.toLowerCase()} note was delivered to ${CONTACT_INFO.email}.`,
      });
    } catch (error) {
      const errorMessage =
        error instanceof TypeError
          ? "A network error interrupted the request. Please check your connection or use email/WhatsApp below."
          : error instanceof Error
            ? error.message
            : "Your message couldn’t be sent right now. Please try again or contact me directly by email.";
      setSubmitState("error");
      setSubmitError(errorMessage);
      setToast({
        id: Date.now(),
        variant: "error",
        badge: "DELIVERY NOTICE // ERROR",
        title: "Couldn’t send inquiry.",
        detail: errorMessage,
      });
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitState("idle");
    setSubmitError("");
    setSubmittedSummary(null);
    setDropdownOpen(false);
  };

  const fieldBorder = (hasError?: string, filled?: string) =>
    hasError
      ? "border-[#ff8066]"
      : filled
        ? "border-[rgba(242,239,232,0.42)]"
        : "border-white/[0.16] hover:border-[rgba(242,239,232,0.45)]";

  return (
    <>
      <ContactToast notice={toast} onDismiss={() => setToast(null)} />

      {submitState === "success" ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 border border-[#25D366]/35 bg-white/[0.025] p-6 sm:p-8"
          id="contact-form"
          role="status"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className="relative grid h-[54px] w-[54px] place-items-center rounded-full border border-[#25D366]/60 bg-[#25D366]/10 text-[#25D366]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <motion.path
                  d="M5 12.5 9.5 17 19 7.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
                />
              </svg>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-3 py-1.5 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.1em] text-[#25D366]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
              Delivered to inbox
            </span>
          </div>

          <h3 className="m-0 mt-6 font-[family-name:var(--display)] text-[clamp(30px,3.5vw,50px)] font-medium leading-none tracking-[-0.05em]">
            Message sent!
          </h3>
          <p className="mb-0 mt-[16px] max-w-[500px] text-[13px] leading-[1.7] text-[#aaa6a0]">
            Thanks for reaching out
            {submittedSummary?.name ? `, ${submittedSummary.name}` : ""}. Your
            inquiry landed safely in my inbox — I usually reply within 24 hours.
          </p>

          {submittedSummary && (
            <div className="mt-6 grid gap-3 border-y border-white/[0.12] py-4 sm:grid-cols-2">
              <div>
                <span className="block font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.1em] text-[#8b8882]">
                  Inquiry Type
                </span>
                <span className="mt-1 block text-[13px] text-[var(--white)]">
                  {submittedSummary.inquiryLabel}
                </span>
              </div>
              <div className="min-w-0">
                <span className="block font-[family-name:var(--mono)] text-[8px] uppercase tracking-[0.1em] text-[#8b8882]">
                  Reply Address
                </span>
                <span className="mt-1 block truncate text-[13px] text-[var(--white)]">
                  {submittedSummary.email}
                </span>
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              className="inline-flex min-h-[48px] items-center justify-center gap-[30px] rounded-full border border-[var(--acid)] bg-[var(--acid)] px-5 py-3.5 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.06em] text-[var(--white)] transition-transform duration-250 hover:-translate-y-0.5 max-[560px]:w-full"
              type="button"
              onClick={reset}
            >
              Send another message <ArrowIcon className="w-[18px] -rotate-45" />
            </button>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3.5 font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.06em] text-[var(--white)] transition-colors hover:border-[#25D366] hover:text-[#25D366] max-[560px]:w-full"
            >
              Or chat on WhatsApp ↗
            </a>
          </div>
        </motion.div>
      ) : (
        <form
      className="min-w-0 border border-white/[0.16] bg-white/[0.02] p-6 sm:p-8"
      id="contact-form"
      data-reveal
      onSubmit={submit}
      noValidate
    >
      <div className="border-b border-white/[0.14] pb-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="m-0 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.12em] text-[var(--acid)]">
            Inquiry Brief
          </p>
          <span
            className={`font-[family-name:var(--mono)] text-[9px] uppercase tracking-[0.1em] ${
              completedCount === 4 ? "text-[#25D366]" : "text-[#8b8882]"
            }`}
          >
            {completedCount} / 4 Completed
          </span>
        </div>
        <h3 className="m-0 font-[family-name:var(--display)] text-[clamp(28px,3.2vw,44px)] font-medium leading-[1.02] tracking-[-0.045em]">
          Tell me what you’re building.
        </h3>
      </div>

      {/* 01 Name */}
      <div
        className={`-mx-2 rounded-lg border-b px-2 pb-[15px] pt-[20px] transition-colors focus-within:border-[var(--acid)] focus-within:bg-white/[0.03] ${fieldBorder(
          errors.name,
          values.name
        )}`}
      >
        <label
          htmlFor="contact-name"
          className="flex items-center justify-between gap-3 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#aaa6a0]"
        >
          <span className="flex items-center gap-3">
            <span className="text-[var(--acid)]">01</span>Your name
          </span>
          {values.name.trim() && (
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
          )}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Enter your name"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="w-full cursor-text rounded-none border-0 bg-transparent pb-0.5 pt-2.5 font-[family-name:var(--body)] text-[15.5px] leading-[1.5] text-[var(--paper)] caret-[var(--acid)] outline-none placeholder:text-[#74716c] placeholder:opacity-100"
        />
        {errors.name && (
          <p
            className="mb-0 mt-[7px] font-[family-name:var(--mono)] text-[8.5px] text-[#ff8066]"
            id="name-error"
            role="alert"
          >
            {errors.name}
          </p>
        )}
      </div>

      {/* 02 Email */}
      <div
        className={`-mx-2 rounded-lg border-b px-2 pb-[15px] pt-[20px] transition-colors focus-within:border-[var(--acid)] focus-within:bg-white/[0.03] ${fieldBorder(
          errors.email,
          values.email
        )}`}
      >
        <label
          htmlFor="contact-email"
          className="flex items-center justify-between gap-3 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#aaa6a0]"
        >
          <span className="flex items-center gap-3">
            <span className="text-[var(--acid)]">02</span>Email address
          </span>
          {values.email.trim() && (
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
          )}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="w-full cursor-text rounded-none border-0 bg-transparent pb-0.5 pt-2.5 font-[family-name:var(--body)] text-[15.5px] leading-[1.5] text-[var(--paper)] caret-[var(--acid)] outline-none placeholder:text-[#74716c] placeholder:opacity-100"
        />
        {errors.email && (
          <p
            className="mb-0 mt-[7px] font-[family-name:var(--mono)] text-[8.5px] text-[#ff8066]"
            id="email-error"
            role="alert"
          >
            {errors.email}
          </p>
        )}
      </div>

      {/* 03 Apple HIG-inspired Inquiry Dropdown */}
      <div
        ref={dropdownRef}
        className={`relative -mx-2 rounded-lg border-b px-2 pb-[15px] pt-[20px] transition-colors ${
          dropdownOpen
            ? "z-30 border-[var(--acid)] bg-white/[0.03]"
            : fieldBorder(errors.inquiryType, values.inquiryType)
        }`}
      >
        <label
          id="contact-type-label"
          htmlFor="contact-type"
          className="flex items-center justify-between gap-3 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#aaa6a0]"
        >
          <span className="flex items-center gap-3">
            <span className="text-[var(--acid)]">03</span>What’s this about?
          </span>
          {values.inquiryType && (
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
          )}
        </label>

        <input type="hidden" name="inquiryType" value={values.inquiryType} />

        <button
          id="contact-type"
          type="button"
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          aria-labelledby="contact-type-label contact-type"
          aria-describedby={errors.inquiryType ? "type-error" : undefined}
          onClick={() =>
            dropdownOpen ? setDropdownOpen(false) : openDropdown()
          }
          onKeyDown={handleDropdownKeyDown}
          className="flex min-h-[44px] w-full items-center justify-between gap-4 border-0 bg-transparent pb-0.5 pt-2.5 text-left font-[family-name:var(--body)] text-[15.5px] leading-[1.5] outline-none"
        >
          <span
            className={
              selectedOption ? "text-[var(--paper)]" : "text-[#74716c]"
            }
          >
            {selectedOption ? selectedOption.label : "Select an inquiry type"}
          </span>

          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
              dropdownOpen ? "text-[var(--acid)]" : "text-[#8b8882]"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 6.25 8 3.25l3 3" />
            <path d="M5 9.75 8 12.75l3-3" />
          </svg>
        </button>

        <AnimatePresence>
          {dropdownOpen && (
            <motion.ul
              id="inquiry-listbox"
              role="listbox"
              aria-labelledby="contact-type-label"
              aria-activedescendant={`inquiry-opt-${inquiryOptions[highlightedIndex].value}`}
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 32,
                mass: 0.8,
              }}
              className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 m-0 list-none origin-top rounded-2xl border border-white/[0.14] bg-[#1c1c1e]/95 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-xl"
            >
              {inquiryOptions.map((option, index) => {
                const isSelected = values.inquiryType === option.value;
                const isHighlighted = highlightedIndex === index;

                return (
                  <li
                    key={option.value}
                    id={`inquiry-opt-${option.value}`}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => selectOption(option.value)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors duration-150 ${
                      isHighlighted
                        ? "bg-white/[0.1]"
                        : isSelected
                          ? "bg-white/[0.05]"
                          : "bg-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 shrink-0 items-center justify-center text-[13px] transition-opacity duration-150 ${
                          isSelected
                            ? "text-[var(--acid)] opacity-100"
                            : "opacity-0"
                        }`}
                      >
                        ✓
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[14.5px] font-medium leading-tight tracking-[-0.01em] text-[var(--paper)]">
                          {option.label}
                        </span>
                        <span className="mt-0.5 text-[11.5px] leading-tight text-[#8e8e93]">
                          {option.hint}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[var(--acid)]">
                        Selected
                      </span>
                    )}
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>

        {errors.inquiryType && (
          <p
            className="mb-0 mt-[7px] font-[family-name:var(--mono)] text-[8.5px] text-[#ff8066]"
            id="type-error"
            role="alert"
          >
            {errors.inquiryType}
          </p>
        )}
      </div>

      {/* 04 Message */}
      <div
        className={`-mx-2 rounded-lg border-b px-2 pb-[15px] pt-[20px] transition-colors focus-within:border-[var(--acid)] focus-within:bg-white/[0.03] ${fieldBorder(
          errors.message,
          values.message
        )}`}
      >
        <label
          htmlFor="contact-message"
          className="flex items-center justify-between gap-3 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#aaa6a0]"
        >
          <span className="flex items-center gap-3">
            <span className="text-[var(--acid)]">04</span>Your message
          </span>
          {values.message.trim() && (
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)]" />
          )}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell me a little about your idea..."
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="min-h-[116px] w-full cursor-text resize-y rounded-none border-0 bg-transparent pb-0.5 pt-2.5 font-[family-name:var(--body)] text-[15.5px] leading-[1.5] text-[var(--paper)] caret-[var(--acid)] outline-none placeholder:text-[#74716c] placeholder:opacity-100"
        />
        {errors.message && (
          <p
            className="mb-0 mt-[7px] font-[family-name:var(--mono)] text-[8.5px] text-[#ff8066]"
            id="message-error"
            role="alert"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateField("website", event.target.value)}
        />
      </div>

      {submitState === "error" && (
        <div
          className="mt-5 border-b border-t border-[#ff8066] py-[18px]"
          role="alert"
        >
          <strong className="font-[family-name:var(--display)] text-[18px] uppercase text-[#ff8066]">
            Something went wrong.
          </strong>
          <p className="mb-0 mt-[7px] text-[12px] leading-[1.6] text-[#aaa6a0]">
            {submitError}
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <a
              href={buildMailtoHref(
                values,
                selectedOption?.label ?? values.inquiryType
              )}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.06em] text-[var(--white)] transition-colors hover:border-[var(--acid)] hover:text-[var(--acid)]"
            >
              Send via email app ↗
            </a>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.06em] text-[var(--white)] transition-colors hover:border-[#25D366] hover:text-[#25D366]"
            >
              Chat on WhatsApp ↗
            </a>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          className="group inline-flex min-h-[48px] items-center justify-center gap-[30px] rounded-full border border-[var(--acid)] bg-[var(--acid)] px-6 py-3.5 font-[family-name:var(--mono)] text-[9.5px] uppercase tracking-[0.08em] text-[var(--white)] transition-all duration-250 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-[0.58] max-[560px]:w-full"
          type="submit"
          disabled={submitState === "submitting"}
        >
          {submitState === "submitting"
            ? "Sending..."
            : submitState === "error"
              ? "Try again"
              : "Send message"}{" "}
          <ArrowIcon className="w-[18px] -rotate-45 transition-transform duration-250 group-hover:translate-x-[3px]" />
        </button>

        <span className="font-[family-name:var(--mono)] text-[8.5px] uppercase tracking-[0.08em] text-[#8b8882]">
          Usually replies within 24h
        </span>
      </div>
    </form>
      )}
    </>
  );
}
