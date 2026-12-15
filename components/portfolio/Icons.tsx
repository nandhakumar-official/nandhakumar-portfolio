type IconProps = { className?: string };

export function ArrowIcon({ className = "" }: IconProps) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 12h15M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CodeIcon({ className = "" }: IconProps) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 40 40" fill="none">
      <path
        d="m14 12-8 8 8 8M26 12l8 8-8 8M23 7l-6 26"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function SparkIcon({ className = "" }: IconProps) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 40 40" fill="none">
      <path
        d="M20 3c0 10.8-6.2 17-17 17 10.8 0 17 6.2 17 17 0-10.8 6.2-17 17-17-10.8 0-17-6.2-17-17Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
