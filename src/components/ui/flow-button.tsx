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
  /** Activates hover animation from a parent `group` container instead of own hover */
  useParentGroup?: boolean;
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
  useParentGroup = false,
  className = '',
}: FlowButtonProps) {
  const Icon = getIconComponent(icon);
  const label = children ?? text;

  const groupClass = useParentGroup ? '' : 'group';

  const sizeClasses = compact
    ? 'min-h-[44px] px-7 py-2.5 type-label'
    : 'min-h-[46px] px-9 py-2.5 type-label';

  // Palette-matched dark theme variants keeping the signature FlowButton expanding circle morph
  const theme = {
    outline: {
      base: 'border-[1.5px] border-[#F7F3F0]/32 bg-[#0C0B0B]/70 text-white hover:border-transparent hover:text-white',
      parentHover: 'group-hover:border-transparent group-hover:text-white',
      circle: 'bg-[#FF2020]',
      strokeBase: 'stroke-white',
      strokeHover: 'group-hover:stroke-white',
      focus: '',
      shadow: 'hover:shadow-[0_12px_30px_rgba(120,6,6,0.45)]',
    },
    scarlet: {
      base: 'border-[1.5px] border-transparent bg-[#FF2020] text-white shadow-[0_10px_28px_rgba(120,6,6,0.46)] hover:border-transparent hover:text-[#050505]',
      parentHover: 'group-hover:border-transparent group-hover:text-[#050505]',
      circle: 'bg-white',
      strokeBase: 'stroke-white',
      strokeHover: 'group-hover:stroke-[#050505]',
      focus: 'on-scarlet',
      shadow: 'hover:shadow-[0_12px_30px_rgba(24,10,8,0.35)]',
    },
    white: {
      base: 'border-[1.5px] border-transparent bg-white text-[#050505] shadow-[0_10px_28px_rgba(22,12,10,0.28)] hover:border-transparent hover:text-white',
      parentHover: 'group-hover:border-transparent group-hover:text-white',
      circle: 'bg-[#FF2020]',
      strokeBase: 'stroke-[#050505]',
      strokeHover: 'group-hover:stroke-white',
      focus: '',
      shadow: 'hover:shadow-[0_12px_30px_rgba(120,6,6,0.48)]',
    },
  }[variant];

  const classes = [
    groupClass,
    'relative inline-flex shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[100px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap cursor-pointer',
    'transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)]',
    useParentGroup ? 'group-hover:rounded-[12px]' : 'hover:rounded-[12px]',
    'active:scale-[0.95]',
    sizeClasses,
    theme.base,
    useParentGroup ? theme.parentHover : '',
    theme.shadow,
    theme.focus,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const arrowLeftHoverClass = compact ? 'group-hover:left-3' : 'group-hover:left-3.5';
  const arrowRightRestClass = compact ? 'right-3' : 'right-3.5';

  const inner = (
    <>
      {/* Left incoming arrow (arr-2) */}
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute z-[9] h-4 w-4 shrink-0 fill-none -left-8 ${theme.strokeBase} ${theme.strokeHover} transition-all duration-[750ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${arrowLeftHoverClass}`}
      />

      {/* Label text */}
      <span className="relative z-[1] inline-flex max-w-full min-w-0 items-center gap-1.5 -translate-x-2.5 whitespace-nowrap transition-transform duration-[750ms] ease-out group-hover:translate-x-2.5">
        {label}
      </span>

      {/* Expanding liquid circle fill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-all duration-[750ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:h-[360px] group-hover:w-[360px] group-hover:opacity-100 ${theme.circle}`}
      />

      {/* Right outgoing arrow (arr-1) */}
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute z-[9] h-4 w-4 shrink-0 fill-none ${arrowRightRestClass} ${theme.strokeBase} ${theme.strokeHover} transition-all duration-[750ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-right-8`}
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
