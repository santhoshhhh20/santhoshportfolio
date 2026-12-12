import React from 'react';
import { ArrowFillButton } from '@/components/ui/arrow-fill-button';
import { cn } from '@/lib/utils';

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
  label?: string;
  size?: 'sm' | 'md';
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  href,
  onClick,
  className = '',
  label = 'Live Project',
  size = 'md',
}) => {
  const isExternal = Boolean(href && href !== '#');

  return (
    <ArrowFillButton
      btnText={label}
      href={isExternal ? href : '#'}
      size={size}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onClick={(event) => {
        if (!isExternal && onClick) {
          event.preventDefault();
          onClick();
        } else {
          onClick?.();
        }
      }}
      bgColor="#0C0C0C"
      textColor="#D7E2EA"
      fillBgColor="#D7E2EA"
      fillTextColor="#0C0C0C"
      hoverFillBgColor="#FFFFFF"
      hoverFillTextColor="#0C0C0C"
      arrowColor="#0C0C0C"
      hoverArrowColor="#0C0C0C"
      className={cn('border-[#D7E2EA]/60', className)}
    />
  );
};
