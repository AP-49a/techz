import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ActionPillProps {
  href?: string;
  onClick?: () => void;
  variant?: 'white' | 'scarlet' | 'outline';
  icon?: 'right' | 'up-right';
  children: ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

export function ActionPill({
  href,
  onClick,
  variant = 'white',
  icon = 'right',
  children,
  className = '',
  external = false,
  ariaLabel,
  type = 'button',
}: ActionPillProps) {
  const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight;

  const baseClasses =
    'group inline-flex min-h-[44px] shrink-0 items-center justify-between gap-3 rounded-full pl-5 pr-1.5 py-1.5 type-label font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-[background-color,border-color,transform] duration-200 cursor-pointer';

  const variantClasses = {
    white:
      'bg-white text-[#050505] hover:bg-[#ECE6E3] shadow-[0_10px_28px_rgba(22,12,10,0.28)]',
    scarlet:
      'on-scarlet bg-[#FF2020] text-white hover:bg-[#ff3636] shadow-[0_12px_30px_rgba(120,6,6,0.48)]',
    outline:
      'border border-[#F7F3F0]/25 bg-[#0C0B0B]/85 text-white hover:border-[#F7F3F0]/55 hover:bg-[#1C1919]',
  }[variant];

  const badgeClasses = {
    white: 'bg-[#FF2020] text-white',
    scarlet: 'bg-white text-[#050505]',
    outline: 'bg-white text-[#050505]',
  }[variant];

  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${
          icon === 'up-right' ? 'group-hover:-translate-y-0.5' : ''
        } ${badgeClasses}`}
        aria-hidden="true"
      >
        <Icon className="h-4 w-4 stroke-[2.25]" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
