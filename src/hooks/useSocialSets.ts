import { useQuery } from '@tanstack/react-query';
import { TypefullyClient } from '../api/client';
import { useStore } from '../store/store';

export function useSocialSets() {
  const token = useStore((state) => state.token);

  return useQuery({
    queryKey: ['socialSets', token],
    queryFn: async () => {
      if (!token) throw new Error('No token');
      const client = new TypefullyClient(token);
      const response = await client.getSocialSets();
      return response.results;
    },
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
