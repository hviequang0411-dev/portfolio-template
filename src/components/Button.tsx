import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();

  const baseStyles =
    'group/btn inline-flex items-center justify-center font-mono font-semibold rounded transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-[#0D9488] hover:bg-[#0F766E] text-white dark:bg-[#64FFDA] dark:hover:bg-[#52E8C4] dark:text-[#0A192F] shadow-sm shadow-[#0D9488]/20 dark:shadow-[#64FFDA]/20 border border-transparent',
    secondary:
      'bg-[#EEF2F6] hover:bg-[#E2E8F0] text-[#0A192F] dark:bg-[#112240] dark:hover:bg-[#1D3461] dark:text-[#CCD6F6] border border-slate-200 dark:border-[#233554]',
    outline:
      'border border-[#0D9488] dark:border-[#64FFDA] text-[#0D9488] dark:text-[#64FFDA] bg-transparent hover:bg-[#0D9488]/10 dark:hover:bg-[#64FFDA]/10 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#0D9488] dark:hover:shadow-[3px_3px_0_0_#64FFDA]',
    ghost:
      'hover:bg-slate-200/60 dark:hover:bg-[#112240] text-[#475569] dark:text-[#A8B2D1]',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-3 text-xs sm:text-sm',
    lg: 'px-6 py-3.5 text-sm',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && (
        <span className="ml-2 transition-transform duration-200 group-hover/btn:translate-x-1">
          {icon}
        </span>
      )}
    </motion.button>
  );
};

export default Button;
