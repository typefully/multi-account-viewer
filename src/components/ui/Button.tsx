import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150',
          'focus:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/20 focus-visible:ring-offset-1',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-accent text-white hover:brightness-[0.95]': variant === 'primary',
            'bg-bg2 dark:bg-dark-bg3 text-c2 dark:text-dark-c2 hover:bg-bg3 dark:hover:bg-dark-bg4': variant === 'secondary',
            'text-c2 dark:text-dark-c2 hover:bg-bg2 dark:hover:bg-dark-bg3': variant === 'ghost',
            'bg-bg0 dark:bg-dark-bg3 text-c2 dark:text-dark-c2 shadow-2xs border-[0.5px] border-c7 dark:border-dark-c6 hover:border-c6 dark:hover:border-dark-c5': variant === 'white',
          },
          {
            'text-[13px] px-3 py-1.5 gap-1.5': size === 'sm',
            'text-[14px] px-4 py-2 gap-2': size === 'md',
            'text-[15px] px-5 py-2.5 gap-2': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
