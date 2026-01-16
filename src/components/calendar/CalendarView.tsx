import {
  addDays,
  addWeeks,
  format,
  isToday,
  startOfDay,
  startOfWeek,
} from "date-fns";
import { useMemo } from "react";
import type { DraftWithAccount } from "../../api/types";
import { cn, getDraftDisplayDate } from "../../lib/utils";
import { useStore } from "../../store/store";
import { Avatar } from "../ui/Avatar";
import { Skeleton } from "../ui/Skeleton";

interface CalendarViewProps {
  drafts: DraftWithAccount[];
  isLoading?: boolean;
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function MiniDraftCard({ draft }: { draft: DraftWithAccount }) {
  const isPublished = draft.status === "published";
  const displayDate = getDraftDisplayDate(draft);
  const time = displayDate ? format(new Date(displayDate), "h:mm a") : "";
  const teamName = draft.account.team?.name;

  return (
    <a
      href={draft.private_url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "block rounded-lg p-2 text-left",
        "bg-bg2 dark:bg-dark-bg3",
        "hover:bg-bg3 dark:hover:bg-dark-bg4",
        "transition-colors",
        "cursor-pointer",
        "ring-1 ring-c1/3 dark:ring-dark-c1/3",
        isPublished && "opacity-80"
      )}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header with avatar, time, and team */}
      <div className="flex items-center gap-2 mb-1.5">
        <Avatar
          src={draft.account.profile_image_url}
          alt={draft.account.name || draft.account.username}
          size="xs"
          className="shrink-0"
          style={{ boxShadow: `0 0 0 2px ${draft.accountColor}` }}
        />
        <div className="flex flex-col min-w-0">
          <span
            className={cn(
              "text-[10px] font-medium",
              isPublished
                ? "text-accent font-semibold"
                : "text-c2 dark:text-dark-c2"
            )}
          >
            {isPublished ? "Published" : time}
          </span>
          {teamName && (
            <span className="text-[9px] text-c4 dark:text-dark-c4 truncate leading-snug">
              {teamName}
            </span>
          )}
        </div>
      </div>
      {/* Preview text */}
      <div className="text-[11px] text-c1 dark:text-dark-c1 line-clamp-2 leading-snug">
        {draft.preview || "Untitled"}
      </div>
    </a>
  );
}

export function CalendarView({ drafts, isLoading }: CalendarViewProps) {
  const weekCount = useStore((state) => state.weekCount);
  const weekOffset = useStore((state) => state.weekOffset);

  // Calculate the start of the current view
  const viewStart = useMemo(() => {
    const today = startOfDay(new Date());
    const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday
    return addWeeks(weekStart, weekOffset);
  }, [weekOffset]);

  // Generate array of days for the view
  const days = useMemo(() => {
    const result: Date[] = [];
    for (let i = 0; i < weekCount * 7; i++) {
      result.push(addDays(viewStart, i));
    }
    return result;
  }, [viewStart, weekCount]);

  // Group drafts by day
  const draftsByDay = useMemo(() => {
    const map = new Map<string, DraftWithAccount[]>();

    drafts.forEach((draft) => {
      const displayDate = getDraftDisplayDate(draft);
      if (!displayDate) return;
      const dayKey = startOfDay(new Date(displayDate)).toISOString();
      if (!map.has(dayKey)) map.set(dayKey, []);
      map.get(dayKey)!.push(draft);
    });

    // Sort drafts within each day by time
    map.forEach((dayDrafts) => {
      dayDrafts.sort((a, b) => {
        const dateA = getDraftDisplayDate(a);
        const dateB = getDraftDisplayDate(b);
        return new Date(dateA!).getTime() - new Date(dateB!).getTime();
      });
    });

    return map;
  }, [drafts]);

  if (isLoading) {
    return (
      <div className="h-full flex flex-col">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-px bg-c7 dark:bg-dark-c6">
          {DAYS.map((day) => (
            <div
              key={day}
              className="bg-bg0 dark:bg-dark-bg0 text-center text-[11px] font-medium text-c4 dark:text-dark-c4 py-1.5"
            >
              {day}
            </div>
          ))}
        </div>
        {/* Skeleton grid */}
        <div
          className="grid grid-cols-7 gap-px bg-c7 dark:bg-dark-c6 flex-1"
          style={{ gridTemplateRows: `repeat(${weekCount}, 1fr)` }}
        >
          {Array.from({ length: weekCount * 7 }).map((_, i) => (
            <Skeleton key={i} className="rounded-none min-h-0" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-px bg-c7 dark:bg-dark-c6">
        {DAYS.map((day) => (
          <div
            key={day}
            className="bg-bg0 dark:bg-dark-bg0 text-center text-[11px] font-medium text-c4 dark:text-dark-c4 py-1.5"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        className="grid grid-cols-7 gap-px bg-c7 dark:bg-dark-c6 flex-1"
        style={{ gridTemplateRows: `repeat(${weekCount}, 1fr)` }}
      >
        {days.map((day) => {
          const dayKey = day.toISOString();
          const dayDrafts = draftsByDay.get(dayKey) || [];
          const isPast = day < startOfDay(new Date());

          return (
            <div
              key={dayKey}
              className={cn(
                "p-2 flex flex-col min-h-0 overflow-hidden",
                isPast ? "bg-bg1 dark:bg-dark-bg1" : "bg-bg0 dark:bg-dark-bg0"
              )}
            >
              {/* Day number */}
              <div className="flex items-center gap-1 mb-1 shrink-0">
                <span
                  className={cn(
                    "text-xs font-medium",
                    isToday(day)
                      ? "w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-[11px]"
                      : "text-c2 dark:text-dark-c2"
                  )}
                >
                  {format(day, "d")}
                </span>
                {isToday(day) && (
                  <span className="text-[10px] text-accent font-medium">
                    Today
                  </span>
                )}
              </div>

              {/* Draft cards */}
              <div className="flex-1 overflow-y-auto space-y-1 min-h-0">
                {dayDrafts.map((draft) => (
                  <MiniDraftCard key={draft.id} draft={draft} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
