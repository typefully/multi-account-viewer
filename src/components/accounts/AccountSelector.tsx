import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Skeleton } from '../ui/Skeleton';
import { useStore, getAccountColor } from '../../store/store';
import type { SocialSet } from '../../api/types';
import { cn } from '../../lib/utils';

interface AccountSelectorProps {
  accounts: SocialSet[];
  isLoading?: boolean;
}

export function AccountSelector({ accounts, isLoading }: AccountSelectorProps) {
  const selectedAccountIds = useStore((state) => state.selectedAccountIds);
  const toggleAccount = useStore((state) => state.toggleAccount);
  const selectAll = useStore((state) => state.selectAll);
  const deselectAll = useStore((state) => state.deselectAll);
  const setSelectedAccountIds = useStore((state) => state.setSelectedAccountIds);

  const allAccountIds = accounts.map((a) => a.id);
  const noneSelected = selectedAccountIds.length === 0;

  // Group accounts by team
  const grouped = accounts.reduce((acc, account) => {
    const teamName = account.team?.name || 'Personal';
    if (!acc[teamName]) acc[teamName] = [];
    acc[teamName].push(account);
    return acc;
  }, {} as Record<string, SocialSet[]>);

  const teamNames = Object.keys(grouped).sort((a, b) => {
    if (a === 'Personal') return -1;
    if (b === 'Personal') return 1;
    return a.localeCompare(b);
  });

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="w-8 h-8 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="py-2">
      {/* Header */}
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-[11px] font-medium text-c4 dark:text-dark-c4 uppercase tracking-wider">
          Social Sets
        </span>
        <button
          onClick={() => noneSelected ? selectAll(allAccountIds) : deselectAll()}
          className="text-[12px] text-accent font-medium hover:underline"
        >
          {noneSelected ? 'Select all' : 'Select none'}
        </button>
      </div>

      {/* Account groups */}
      {teamNames.map((teamName) => {
        const teamAccountIds = grouped[teamName].map((a) => a.id);
        const teamAllSelected = teamAccountIds.every((id) => selectedAccountIds.includes(id));

        const toggleTeam = () => {
          if (teamAllSelected) {
            // Deselect all in this team
            setSelectedAccountIds(selectedAccountIds.filter((id) => !teamAccountIds.includes(id)));
          } else {
            // Select all in this team
            const newIds = [...new Set([...selectedAccountIds, ...teamAccountIds])];
            setSelectedAccountIds(newIds);
          }
        };

        return (
          <div key={teamName} className="mb-2">
            {teamNames.length > 1 && (
              <button
                onClick={toggleTeam}
                className="w-full px-4 py-1.5 flex items-center gap-1.5 text-[12px] font-medium text-c3 dark:text-dark-c3 hover:text-c2 dark:hover:text-dark-c2 transition-colors"
              >
                {teamAllSelected ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
                {teamName}
                <span className="ml-auto text-[10px] opacity-60">
                  {teamAccountIds.filter((id) => selectedAccountIds.includes(id)).length}/{teamAccountIds.length}
                </span>
              </button>
            )}
            {grouped[teamName].map((account) => {
              const isSelected = selectedAccountIds.includes(account.id);
              const color = getAccountColor(account.id, allAccountIds);

              return (
                <button
                  key={account.id}
                  onClick={() => toggleAccount(account.id)}
                className={cn(
                  'w-full px-4 py-2 flex items-center gap-3',
                  'hover:bg-bg3 dark:hover:bg-dark-bg3 transition-colors',
                  'text-left'
                )}
              >
                {/* Color indicator & checkbox */}
                <div
                  className={cn(
                    'w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors',
                    isSelected ? 'text-white' : 'border-2 border-c6 dark:border-dark-c5'
                  )}
                  style={isSelected ? { backgroundColor: color } : undefined}
                >
                  {isSelected && <Check size={14} strokeWidth={3} />}
                </div>

                {/* Avatar */}
                <Avatar
                  src={account.profile_image_url}
                  alt={account.name || account.username}
                  size="sm"
                />

                {/* Name & username */}
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium text-c1 dark:text-dark-c1 truncate">
                    {account.name || account.username}
                  </div>
                  {account.name && (
                    <div className="text-[12px] text-c3 dark:text-dark-c3 truncate">
                      @{account.username}
                    </div>
                  )}
                </div>
              </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
