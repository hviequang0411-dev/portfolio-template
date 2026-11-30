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
    'group/btn inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#FF5A36] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-[#FF5A36] hover:bg-[#E84825] text-[#F5F2EB] shadow-sm shadow-[#FF5A36]/20 hover:shadow-md hover:shadow-[#FF5A36]/30 border border-[#FF7455]/40',
    secondary:
      'bg-[#EFECE4] hover:bg-[#E5E0D5] text-[#171614] dark:bg-[#1D1C19] dark:hover:bg-[#262420] dark:text-[#F5F2EB] border border-[#171614]/12 dark:border-[#F5F2EB]/12',
    outline:
      'border border-[#171614]/25 dark:border-[#F5F2EB]/25 text-[#171614] dark:text-[#F5F2EB] hover:border-[#FF5A36] hover:text-[#FF5A36] dark:hover:border-[#FF5A36] dark:hover:text-[#FF5A36] bg-transparent',
    ghost:
      'hover:bg-[#171614]/5 dark:hover:bg-[#F5F2EB]/5 text-[#4A4740] dark:text-[#B8B2A6]',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs tracking-wide',
    md: 'px-5 py-2.5 text-sm tracking-wide',
    lg: 'px-6 py-3.5 text-base tracking-wide',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      whileHover={prefersReducedMotion ? undefined : { y: -1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <span className="mr-2 transition-transform duration-200">{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span className="ml-2 transition-transform duration-200 group-hover/btn:translate-x-1">{icon}</span>
      )}
    </motion.button>
  );
};

export default Button;
