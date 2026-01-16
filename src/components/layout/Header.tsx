import { Calendar, List, Moon, Sun, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { useStore } from '../../store/store';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../lib/utils';

interface HeaderProps {
  onSettingsClick: () => void;
}

export function Header({ onSettingsClick }: HeaderProps) {
  const viewMode = useStore((state) => state.viewMode);
  const setViewMode = useStore((state) => state.setViewMode);
  const weekCount = useStore((state) => state.weekCount);
  const setWeekCount = useStore((state) => state.setWeekCount);
  const weekOffset = useStore((state) => state.weekOffset);
  const setWeekOffset = useStore((state) => state.setWeekOffset);
  const goToToday = useStore((state) => state.goToToday);
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  return (
    <header className="shrink-0 bg-bg0 dark:bg-dark-bg0 border-b border-c7 dark:border-dark-c6">
      <div className="flex items-center justify-between px-4 h-12">
        {/* Left: Navigation (Calendar view) or empty spacer */}
        {viewMode === 'calendar' ? (
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setWeekOffset(weekOffset - 1)}
              className="px-2"
            >
              <ChevronLeft size={18} />
            </Button>
            <Button
              variant="white"
              size="sm"
              onClick={goToToday}
              className={cn(weekOffset === 0 && 'bg-accent/10 text-accent border-accent/30')}
            >
              Today
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setWeekOffset(weekOffset + 1)}
              className="px-2"
            >
              <ChevronRight size={18} />
            </Button>

            {/* Week count selector */}
            <div className="ml-3 hidden md:flex items-center gap-0.5 p-1 bg-bg2 dark:bg-dark-bg3 rounded-lg">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setWeekCount(n)}
                  className={cn(
                    'w-7 h-7 text-[13px] rounded-md transition-colors',
                    weekCount === n
                      ? 'bg-accent text-white'
                      : 'text-c2 dark:text-dark-c2 hover:bg-bg3 dark:hover:bg-dark-bg4'
                  )}
                >
                  {n}
                </button>
              ))}
              <span className="text-[12px] text-c3 dark:text-dark-c3 ml-1.5 mr-1">
                weeks
              </span>
            </div>
          </div>
        ) : (
          <div />
        )}

        {/* Right: View toggle, theme, settings */}
        <div className="flex items-center gap-1.5">
          {/* View mode toggle */}
          <div className="flex items-center p-1 bg-bg2 dark:bg-dark-bg3 rounded-lg">
            <button
              onClick={() => setViewMode('calendar')}
              className={cn(
                'p-1.5 rounded-md transition-colors',
                viewMode === 'calendar'
                  ? 'bg-bg0 dark:bg-dark-bg4 text-accent shadow-2xs'
                  : 'text-c3 dark:text-dark-c3 hover:text-c1 dark:hover:text-dark-c1'
              )}
              title="Calendar view"
            >
              <Calendar size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'p-1.5 rounded-md transition-colors',
                viewMode === 'list'
                  ? 'bg-bg0 dark:bg-dark-bg4 text-accent shadow-2xs'
                  : 'text-c3 dark:text-dark-c3 hover:text-c1 dark:hover:text-dark-c1'
              )}
              title="List view"
            >
              <List size={18} />
            </button>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-c3 dark:text-dark-c3 hover:bg-bg2 dark:hover:bg-dark-bg3 transition-colors"
            title={`Theme: ${theme}`}
          >
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Settings */}
          <button
            onClick={onSettingsClick}
            className="p-2 rounded-lg text-c3 dark:text-dark-c3 hover:bg-bg2 dark:hover:bg-dark-bg3 transition-colors"
            title="Settings"
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
