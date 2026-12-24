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
  size?: 'sm' | 'md';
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
  size = 'md',
}: ActionPillProps) {
  const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight;

  const baseClasses =
    'group inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full font-medium tracking-[0.02em] whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF2020] cursor-pointer';

  const sizeClasses = size === 'sm' ? 'pl-4 pr-1.5 py-1.5 text-[13px]' : 'pl-5 pr-1.5 py-1.5 text-xs uppercase';

  const variantClasses = {
    white: 'bg-white text-[#050505] hover:bg-neutral-100 shadow-[0_8px_24px_rgba(0,0,0,0.32)]',
    scarlet:
      'bg-[#FF2020] text-white hover:bg-[#ff3636] shadow-[0_10px_28px_rgba(255,32,32,0.32)]',
    outline:
      'border border-white/25 bg-[#0e0e0e]/80 text-white hover:border-white/55 hover:bg-[#1a1a1a]',
  }[variant];

  const badgeClasses = {
    white: 'bg-[#FF2020] text-white',
    scarlet: 'bg-white text-[#050505]',
    outline: 'bg-white text-[#050505]',
  }[variant];

  const content = (
    <>
      <span>{children}</span>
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
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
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
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
