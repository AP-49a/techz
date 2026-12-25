import type { ReactNode } from 'react';
import { FlowButton } from './ui/flow-button';

interface ActionPillProps {
  href?: string;
  onClick?: () => void;
  variant?: 'white' | 'scarlet' | 'outline';
  icon?: 'right' | 'up-right' | 'up';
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
  return (
    <FlowButton
      href={href}
      onClick={onClick}
      variant={variant}
      icon={icon}
      external={external}
      ariaLabel={ariaLabel}
      type={type}
      className={className}
    >
      {children}
    </FlowButton>
  );
}
