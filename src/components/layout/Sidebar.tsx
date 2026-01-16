import { type ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SidebarProps {
  children: ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        'w-64 shrink-0 border-r border-c7 dark:border-dark-c6',
        'bg-bg1 dark:bg-dark-bg1',
        className
      )}
    >
      {/* Logo & Title */}
      <div className="px-4 py-3 flex items-center gap-2.5">
        <svg width="22" height="22" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="512" height="512" rx="100" className="fill-accent"/>
          <path d="M128 160H384M128 256H320M128 352H256" stroke="white" strokeWidth="40" strokeLinecap="round"/>
        </svg>
        <span className="text-[13px] font-medium text-c2 dark:text-dark-c2">
          Typefully Multiview
        </span>
      </div>

      {/* Content */}
      <div className="overflow-y-auto flex-1">
        {children}
      </div>
    </aside>
  );
}
