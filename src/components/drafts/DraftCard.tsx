import { format } from "date-fns";
import { Check, ExternalLink } from "lucide-react";
import type { DraftWithAccount } from "../../api/types";
import { cn, truncate } from "../../lib/utils";
import { Avatar } from "../ui/Avatar";
import { PlatformIcons } from "./PlatformIcons";

interface DraftCardProps {
  draft: DraftWithAccount;
  compact?: boolean;
  className?: string;
}

export function DraftCard({
  draft,
  compact = false,
  className,
}: DraftCardProps) {
  const isPublished = draft.status === "published";
  const displayDate = isPublished
    ? draft.published_at
      ? new Date(draft.published_at)
      : null
    : draft.scheduled_date
    ? new Date(draft.scheduled_date)
    : null;

  const handleClick = () => {
    window.open(draft.private_url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "w-full text-left rounded-xl border border-c7 dark:border-dark-c6",
        "bg-bg0 dark:bg-dark-bg1",
        "hover:shadow-card hover:border-c6 dark:hover:border-dark-c5",
        "transition-all duration-150",
        "group",
        compact ? "p-2.5" : "p-3.5",
        isPublished && "opacity-75",
        className
      )}
    >
      {/* Header: Account + Time */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          {/* Account color dot */}
          <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: draft.accountColor }}
          />

          {!compact && (
            <Avatar
              src={draft.account.profile_image_url}
              alt={draft.account.name || draft.account.username}
              size="sm"
            />
          )}

          <span
            className={cn(
              "font-medium truncate",
              compact ? "text-[12px]" : "text-[13px]",
              "text-c1 dark:text-dark-c1"
            )}
          >
            {draft.account.name || draft.account.username}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isPublished && (
            <span
              className={cn(
                "flex items-center gap-0.5 text-green-600 dark:text-green-500",
                compact ? "text-[10px]" : "text-[11px]"
              )}
            >
              <Check size={compact ? 10 : 12} />
              {!compact && "Published"}
            </span>
          )}
          {displayDate && (
            <span
              className={cn(
                "text-c3 dark:text-dark-c3",
                compact ? "text-[11px]" : "text-[12px]"
              )}
            >
              {format(displayDate, compact ? "HH:mm" : "MMM d, HH:mm")}
            </span>
          )}
          <ExternalLink
            size={compact ? 12 : 14}
            className="text-c4 dark:text-dark-c4 opacity-0 group-hover:opacity-100 transition-opacity"
          />
        </div>
      </div>

      {/* Preview text */}
      <p
        className={cn(
          "text-c2 dark:text-dark-c2",
          compact ? "text-[12px] line-clamp-2" : "text-[13px] line-clamp-3",
          "mb-2 leading-snug"
        )}
      >
        {draft.draft_title || truncate(draft.preview, compact ? 80 : 150)}
      </p>

      {/* Footer: Platform icons */}
      <PlatformIcons
        x={draft.x_post_enabled}
        linkedin={draft.linkedin_post_enabled}
        threads={draft.threads_post_enabled}
        bluesky={draft.bluesky_post_enabled}
        mastodon={draft.mastodon_post_enabled}
      />
    </button>
  );
}
