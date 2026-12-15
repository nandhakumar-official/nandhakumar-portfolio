type SectionLabelProps = {
  number: string;
  title: string;
  lineClassName?: string;
  numberClassName?: string;
  className?: string;
  reveal?: boolean;
};

export default function SectionLabel({
  number,
  title,
  lineClassName = "bg-[var(--ink)]",
  numberClassName = "text-[var(--acid)]",
  className = "",
  reveal = false,
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-[15px] font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.1em] ${className}`.trim()}
      {...(reveal ? { "data-reveal": "" } : {})}
    >
      <span aria-hidden="true" className={`h-px w-[34px] ${lineClassName}`} />
      <span className={numberClassName}>{number}</span>
      <span>{title}</span>
    </div>
  );
}
