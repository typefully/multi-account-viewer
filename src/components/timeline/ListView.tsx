import { format, isToday, isTomorrow, isThisWeek, startOfDay } from 'date-fns';
import { DraftCard } from '../drafts/DraftCard';
import { Skeleton } from '../ui/Skeleton';
import type { DraftWithAccount } from '../../api/types';
import { getDraftDisplayDate } from '../../lib/utils';
import { CalendarX } from 'lucide-react';

interface ListViewProps {
  drafts: DraftWithAccount[];
  isLoading?: boolean;
}

type DateGroup = {
  label: string;
  date: Date;
  drafts: DraftWithAccount[];
};

function groupDraftsByDate(drafts: DraftWithAccount[]): DateGroup[] {
  const groups = new Map<string, DateGroup>();

  drafts.forEach((draft) => {
    const displayDate = getDraftDisplayDate(draft);
    if (!displayDate) return;

    const date = new Date(displayDate);
    const dayStart = startOfDay(date);
    const key = dayStart.toISOString();

    let label: string;
    if (isToday(date)) {
      label = 'Today';
    } else if (isTomorrow(date)) {
      label = 'Tomorrow';
    } else if (isThisWeek(date, { weekStartsOn: 1 })) {
      label = format(date, 'EEEE'); // Monday, Tuesday, etc.
    } else {
      label = format(date, 'EEEE, MMMM d'); // Monday, January 15
    }

    if (!groups.has(key)) {
      groups.set(key, { label, date: dayStart, drafts: [] });
    }
    groups.get(key)!.drafts.push(draft);
  });

  return Array.from(groups.values()).sort(
    (a, b) => a.date.getTime() - b.date.getTime()
  );
}

export function ListView({ drafts, isLoading }: ListViewProps) {
  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <Skeleton className="h-5 w-24 mb-3" />
            <div className="space-y-3">
              <Skeleton className="h-24 w-full rounded-xl" />
              <Skeleton className="h-24 w-full rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (drafts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-bg2 dark:bg-dark-bg3 flex items-center justify-center mb-4">
          <CalendarX className="w-8 h-8 text-c3 dark:text-dark-c3" />
        </div>
        <h3 className="text-[17px] font-medium text-c1 dark:text-dark-c1 mb-1">
          No posts found
        </h3>
        <p className="text-[14px] text-c2 dark:text-dark-c2 max-w-xs">
          Scheduled and published posts from Typefully will appear here once you select accounts from the sidebar.
        </p>
      </div>
    );
  }

  const groups = groupDraftsByDate(drafts);

  return (
    <div className="p-6 space-y-8">
      {groups.map((group) => (
        <div key={group.date.toISOString()}>
          {/* Date header */}
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-[14px] font-semibold text-c1 dark:text-dark-c1">
              {group.label}
            </h2>
            <span className="text-[12px] text-c3 dark:text-dark-c3">
              {group.drafts.length} {group.drafts.length === 1 ? 'post' : 'posts'}
            </span>
          </div>

          {/* Drafts */}
          <div className="space-y-3">
            {group.drafts.map((draft) => (
              <DraftCard key={draft.id} draft={draft} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
