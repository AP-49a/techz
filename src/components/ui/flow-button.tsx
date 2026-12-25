import type { ReactNode } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';

export type FlowButtonVariant = 'outline' | 'scarlet' | 'white';
export type FlowButtonIcon = 'right' | 'up-right' | 'up' | 'down' | 'chevron-up';

export interface FlowButtonProps {
  /** Label text (preferred shadcn-compatible prop) */
  text?: string;
  /** Optional children fallback when wrapping custom content like MiddleTruncate */
  children?: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: FlowButtonVariant;
  icon?: FlowButtonIcon;
  external?: boolean;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaPressed?: boolean;
  type?: 'button' | 'submit' | 'reset';
  compact?: boolean;
  /** Renders as a non-interactive span (useful inside an outer clickable card/button) */
  as?: 'button' | 'a' | 'span';
  className?: string;
}

function getIconComponent(icon: FlowButtonIcon) {
  switch (icon) {
    case 'up-right':
      return ArrowUpRight;
    case 'up':
      return ArrowUp;
    case 'down':
      return ChevronDown;
    case 'chevron-up':
      return ChevronUp;
    case 'right':
    default:
      return ArrowRight;
  }
}

export function FlowButton({
  text = 'Modern Button',
  children,
  href,
  onClick,
  variant = 'outline',
  icon = 'right',
  external = false,
  ariaLabel,
  ariaExpanded,
  ariaPressed,
  type = 'button',
  compact = false,
  as,
  className = '',
}: FlowButtonProps) {
  const Icon = getIconComponent(icon);
  const label = children ?? text;

  const sizeClasses = compact
    ? 'min-h-[44px] px-7 py-2.5 type-label'
    : 'min-h-[46px] px-9 py-2.5 type-label';

  // Scoped named group (`group/flow`) + isolated stacking context prevents
  // nested card hover leakage and 3D FlipCard compositor z-fighting.
  const theme = {
    outline: {
      base: 'border-[1.5px] border-[#F7F3F0]/32 bg-[#0C0B0B]/85 text-white hover:border-transparent hover:text-white',
      circle: 'bg-[#FF2020]',
      strokeBase: 'stroke-white',
      strokeHover: 'group-hover/flow:stroke-white',
      focus: '',
      shadow: 'hover:shadow-[0_12px_30px_rgba(120,6,6,0.45)]',
    },
    scarlet: {
      base: 'border-[1.5px] border-transparent bg-[#FF2020] text-white shadow-[0_10px_28px_rgba(120,6,6,0.46)] hover:border-transparent hover:text-[#050505]',
      circle: 'bg-white',
      strokeBase: 'stroke-white',
      strokeHover: 'group-hover/flow:stroke-[#050505]',
      focus: 'on-scarlet',
      shadow: 'hover:shadow-[0_12px_30px_rgba(24,10,8,0.35)]',
    },
    white: {
      base: 'border-[1.5px] border-transparent bg-white text-[#050505] shadow-[0_10px_28px_rgba(22,12,10,0.28)] hover:border-transparent hover:text-white',
      circle: 'bg-[#FF2020]',
      strokeBase: 'stroke-[#050505]',
      strokeHover: 'group-hover/flow:stroke-white',
      focus: '',
      shadow: 'hover:shadow-[0_12px_30px_rgba(120,6,6,0.48)]',
    },
  }[variant];

  const classes = [
    'group/flow relative isolate inline-flex shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[100px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap cursor-pointer',
    'transition-[color,border-color,border-radius,box-shadow,transform] duration-[500ms] ease-[cubic-bezier(0.23,1,0.32,1)]',
    'hover:rounded-[12px] active:scale-[0.96]',
    sizeClasses,
    theme.base,
    theme.shadow,
    theme.focus,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const arrowLeftPos = compact ? 'left-3' : 'left-3.5';
  const arrowRightPos = compact ? 'right-3' : 'right-3.5';

  const inner = (
    <>
      {/* Expanding liquid circle fill — GPU-composited scale() for flicker-free 3D card hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[140%] min-w-[260px] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full opacity-0 transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/flow:scale-110 group-hover/flow:opacity-100 ${theme.circle}`}
      />

      {/* Left incoming arrow (arr-2) — transform-only slide */}
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute z-20 h-4 w-4 shrink-0 fill-none ${arrowLeftPos} -translate-x-8 opacity-0 ${theme.strokeBase} ${theme.strokeHover} transition-[transform,opacity,stroke] duration-[550ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/flow:translate-x-0 group-hover/flow:opacity-100`}
      />

      {/* Label text */}
      <span className="relative z-10 inline-flex max-w-full min-w-0 items-center gap-1.5 -translate-x-2.5 whitespace-nowrap transition-transform duration-[550ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/flow:translate-x-2.5">
        {label}
      </span>

      {/* Right outgoing arrow (arr-1) — transform-only slide */}
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute z-20 h-4 w-4 shrink-0 fill-none ${arrowRightPos} translate-x-0 opacity-100 ${theme.strokeBase} ${theme.strokeHover} transition-[transform,opacity,stroke] duration-[550ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/flow:translate-x-8 group-hover/flow:opacity-0`}
      />
    </>
  );

  if (as === 'span') {
    return <span className={classes}>{inner}</span>;
  }

  if (href || as === 'a') {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-pressed={ariaPressed}
      className={classes}
    >
      {inner}
    </button>
  );
}

export default FlowButton;
