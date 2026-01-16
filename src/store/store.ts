import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ViewMode = 'calendar' | 'list';
export type Theme = 'light' | 'dark' | 'system';

interface AppState {
  // Auth
  token: string | null;
  setToken: (token: string | null) => void;

  // Account selection
  selectedAccountIds: number[];
  setSelectedAccountIds: (ids: number[]) => void;
  toggleAccount: (id: number) => void;
  selectAll: (ids: number[]) => void;
  deselectAll: () => void;

  // View mode
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Calendar state
  weekCount: number;
  setWeekCount: (count: number) => void;
  weekOffset: number;
  setWeekOffset: (offset: number) => void;
  goToToday: () => void;

  // Theme
  theme: Theme;
  setTheme: (theme: Theme) => void;

  // Welcome modal
  showWelcome: boolean;
  setShowWelcome: (show: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Auth
      token: null,
      setToken: (token) => set({ token, showWelcome: !token }),

      // Account selection
      selectedAccountIds: [],
      setSelectedAccountIds: (ids) => set({ selectedAccountIds: ids }),
      toggleAccount: (id) => set((state) => ({
        selectedAccountIds: state.selectedAccountIds.includes(id)
          ? state.selectedAccountIds.filter((i) => i !== id)
          : [...state.selectedAccountIds, id]
      })),
      selectAll: (ids) => set({ selectedAccountIds: ids }),
      deselectAll: () => set({ selectedAccountIds: [] }),

      // View mode
      viewMode: 'calendar',
      setViewMode: (mode) => set({ viewMode: mode }),

      // Calendar state
      weekCount: 3,
      setWeekCount: (count) => set({ weekCount: Math.min(5, Math.max(1, count)) }),
      weekOffset: 0,
      setWeekOffset: (offset) => set({ weekOffset: offset }),
      goToToday: () => set({ weekOffset: 0 }),

      // Theme
      theme: 'system',
      setTheme: (theme) => set({ theme }),

      // Welcome modal
      showWelcome: true,
      setShowWelcome: (show) => set({ showWelcome: show }),
    }),
    {
      name: 'typefully-viewer-storage',
      partialize: (state) => ({
        token: state.token,
        selectedAccountIds: state.selectedAccountIds,
        viewMode: state.viewMode,
        weekCount: state.weekCount,
        theme: state.theme,
      }),
    }
  )
);

// Account colors
const ACCOUNT_COLORS = [
  '#3B9AF8', '#10B981', '#F59E0B', '#EF4444',
  '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'
];

export function getAccountColor(accountId: number, allAccountIds: number[]): string {
  const sortedIds = [...allAccountIds].sort((a, b) => a - b);
  const index = sortedIds.indexOf(accountId);
  return ACCOUNT_COLORS[index % ACCOUNT_COLORS.length];
}
