import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  showPasswordToggle?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type, showPasswordToggle, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-[13px] font-medium text-c1 dark:text-dark-c1 mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            className={cn(
              'w-full h-8.5 px-3 text-[14px] rounded-lg',
              'bg-bg0 dark:bg-dark-bg1',
              'border border-c7 dark:border-dark-c6',
              'text-c1 dark:text-dark-c1',
              'placeholder:text-c4 dark:placeholder:text-dark-c4',
              'focus:outline-none focus-visible:ring-[3px] focus-visible:ring-accent/20 focus-visible:border-accent',
              'transition-colors duration-150',
              error && 'border-error focus-visible:ring-error/20',
              isPassword && showPasswordToggle && 'pr-10',
              className
            )}
            {...props}
          />
          {isPassword && showPasswordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-c4 dark:text-dark-c4 hover:text-c2 dark:hover:text-dark-c2 transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-[13px] text-error">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
