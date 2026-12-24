interface SectionLabelProps {
  children: string;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-[#F7F3F0]/14 bg-[#141212] px-3.5 py-1.5 type-label font-medium uppercase tracking-[0.12em] text-[#BDB8B5] whitespace-nowrap ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2020]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
