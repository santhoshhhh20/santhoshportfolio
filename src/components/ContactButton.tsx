import React from 'react';
import { ArrowFillButton } from '@/components/ui/arrow-fill-button';
import { cn } from '@/lib/utils';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
  size?: 'sm' | 'md';
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  className = '',
  label = 'Contact Me',
  size = 'md',
}) => {
  return (
    <ArrowFillButton
      btnText={label}
      href="#contact"
      size={size}
      onClick={(event) => {
        if (onClick) {
          event.preventDefault();
          onClick();
        }
      }}
      bgColor="#B600A8"
      textColor="#FFFFFF"
      fillBgColor="#FFFFFF"
      fillTextColor="#0C0C0C"
      hoverFillBgColor="#FFFFFF"
      hoverFillTextColor="#0C0C0C"
      arrowColor="#B600A8"
      hoverArrowColor="#0C0C0C"
      className={cn(
        'bg-[linear-gradient(123deg,#18011F_7%,#B600A8_37%,#7621B0_72%,#BE4C00_100%)] border-white/70 shadow-[0px_6px_22px_rgba(182,0,168,0.35)]',
        className
      )}
    />
  );
};
