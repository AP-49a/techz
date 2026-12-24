interface SectionLabelProps {
  children: string;
  className?: string;
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#BDBDBD] ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
