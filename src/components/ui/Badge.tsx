import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  variant?: 'solid' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, color, variant = 'solid', size = 'sm', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-md',
        {
          'text-[11px] px-1.5 py-0.5': size === 'sm',
          'text-[12px] px-2 py-0.5': size === 'md',
        },
        variant === 'solid' && 'text-white',
        variant === 'outline' && 'border',
        className
      )}
      style={
        color
          ? variant === 'solid'
            ? { backgroundColor: color }
            : { borderColor: color, color }
          : undefined
      }
    >
      {children}
    </span>
  );
}
