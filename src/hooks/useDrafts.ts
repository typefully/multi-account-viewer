import { useQuery } from '@tanstack/react-query';
import { TypefullyClient } from '../api/client';
import { useStore, getAccountColor } from '../store/store';
import type { DraftWithAccount, SocialSet } from '../api/types';

export function useScheduledDrafts(accounts: SocialSet[]) {
  const token = useStore((state) => state.token);
  const selectedAccountIds = useStore((state) => state.selectedAccountIds);

  const allAccountIds = accounts.map(a => a.id);

  return useQuery({
    queryKey: ['scheduledDrafts', token, selectedAccountIds],
    queryFn: async () => {
      if (!token) throw new Error('No token');
      if (selectedAccountIds.length === 0) return [];

      const client = new TypefullyClient(token);

      // Fetch both scheduled and published drafts for all selected accounts in parallel
      const [scheduledResults, publishedResults] = await Promise.all([
        Promise.all(selectedAccountIds.map(id => client.getScheduledDrafts(id))),
        Promise.all(selectedAccountIds.map(id => client.getPublishedDrafts(id))),
      ]);

      // Create a map of accounts for quick lookup
      const accountMap = new Map(accounts.map(a => [a.id, a]));

      // Process scheduled drafts
      const scheduledDrafts: DraftWithAccount[] = scheduledResults
        .flatMap((r, i) =>
          r.results.map(draft => ({
            ...draft,
            account: accountMap.get(selectedAccountIds[i])!,
            accountColor: getAccountColor(selectedAccountIds[i], allAccountIds),
          }))
        )
        .filter(d => d.scheduled_date);

      // Process published drafts - use published_at as the display date
      const publishedDrafts: DraftWithAccount[] = publishedResults
        .flatMap((r, i) =>
          r.results.map(draft => ({
            ...draft,
            account: accountMap.get(selectedAccountIds[i])!,
            accountColor: getAccountColor(selectedAccountIds[i], allAccountIds),
          }))
        )
        .filter(d => d.published_at);

      // Combine and sort by display date (scheduled_date for scheduled, published_at for published)
      const allDrafts = [...scheduledDrafts, ...publishedDrafts].sort((a, b) => {
        const dateA = a.status === 'published' ? a.published_at! : a.scheduled_date!;
        const dateB = b.status === 'published' ? b.published_at! : b.scheduled_date!;
        return new Date(dateA).getTime() - new Date(dateB).getTime();
      });

      return allDrafts;
    },
    enabled: !!token && accounts.length > 0,
    staleTime: 60 * 1000, // 1 minute
    refetchInterval: 60 * 1000, // Auto-refresh every minute
    refetchOnWindowFocus: 'always', // Always refresh when window regains focus
  });
}
