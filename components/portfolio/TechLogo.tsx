type TechLogoProps = {
  name: string;
  className?: string;
};

export default function TechLogo({
  name,
  className = "h-5 w-5",
}: TechLogoProps) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 11.5h5M9.5 11.5v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M17.5 12.2c-.5-.5-1.2-.7-1.9-.7-1.1 0-1.9.6-1.9 1.5 0 2 3.9 1.1 3.9 3.2 0 1-.9 1.8-2.1 1.8-.9 0-1.7-.3-2.2-.9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 16V8.5l8 10.5M15.5 8.5v4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 5.5c-2.8 0-4.5 1.4-5.2 4.1 1-1.4 2.2-1.9 3.6-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.5 2.1 2.8 0 4.5-1.4 5.2-4.1-1 1.4-2.2 1.9-3.6 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.5-2.1ZM7.2 12.3c-2.8 0-4.5 1.4-5.2 4.1 1-1.4 2.2-1.9 3.6-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.5 2.1 2.8 0 4.5-1.4 5.2-4.1-1 1.4-2.2 1.9-3.6 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.5-2.1Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "shadcn/ui":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.4" />
          <path d="M16.5 8.5 8.5 16.5M16.5 13l-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "i18n":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 9.5h17M3.5 14.5h17" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9.5 15V9l5 6V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3.5 14.5c0-3.2 2-5.5 4.8-5.5 2.5 0 4.2 1.8 4.2 4.5H4M13.5 9l6.5 9M20 9l-6.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5c3.5 3.5 5.2 6.8 5.2 10.1 0 3.7-2.2 6.5-5.2 8.2-3-1.7-5.2-4.5-5.2-8.2 0-3.3 1.7-6.6 5.2-10.1Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 8v13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 11.5v5.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17" cy="11.5" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 8.5v7M7 8.5c0 2.5 2.5 3 8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "GitHub Actions":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="m10 8.5 6 3.5-6 3.5V8.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );

    case "Stripe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14.8 9.2c-.7-.5-1.6-.7-2.6-.7-1.6 0-2.7.8-2.7 2 0 2.4 5.5 1.5 5.5 4.2 0 1.3-1.2 2.2-3 2.2-1.1 0-2.1-.3-2.9-.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "AWS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.5 13.5a3.5 3.5 0 0 1 .4-6.9 5 5 0 0 1 9.6-1 4 4 0 0 1 1 7.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 17.5c4.2 2.4 9.8 2.4 14 0M16.8 16.5l2.2 1-.9 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9.5 3.5H12v5H9.5a2.5 2.5 0 0 1 0-5ZM12 3.5h2.5a2.5 2.5 0 0 1 0 5H12v-5ZM9.5 8.5H12v5H9.5a2.5 2.5 0 0 1 0-5ZM9.5 13.5H12v2.75A2.5 2.5 0 1 1 9.5 13.5Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
          <circle cx="14.5" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
  }
}
