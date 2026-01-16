# CLAUDE.md

This is a Typefully Multi-Account Viewer - a standalone SPA that shows scheduled posts across multiple Typefully accounts in a unified calendar view.

## Project Overview

**Purpose:** Open source showcase for the [Typefully API](https://typefully.com/docs/api)

**Stack:**
- Vite + React 19 + TypeScript
- Tailwind CSS v4 (uses `@tailwindcss/postcss`)
- TanStack React Query v5 for data fetching
- Zustand v5 for state management with localStorage persistence
- date-fns for date handling
- Lucide React for icons

## Commands

```bash
pnpm dev      # Start dev server (http://localhost:5173)
pnpm build    # TypeScript check + production build
pnpm preview  # Preview production build
pnpm lint     # ESLint
```

## Architecture

### Key Files

- `src/App.tsx` - Main app component, orchestrates views and modals
- `src/store/store.ts` - Zustand store (token, selectedAccounts, viewMode, weekCount, theme)
- `src/api/client.ts` - Typefully API client with Bearer auth
- `src/api/types.ts` - TypeScript interfaces for API responses

### Data Flow

1. User enters API token in WelcomeModal
2. Token stored in Zustand (persisted to localStorage)
3. `useSocialSets` hook fetches accounts via React Query
4. `useScheduledDrafts` hook fetches drafts for selected accounts in parallel
5. CalendarView or ListView renders drafts with account color coding

### Component Structure

```
src/components/
├── ui/           # Primitives: Button, Input, Modal, Avatar, Badge, Skeleton
├── layout/       # Header (nav, view toggle, theme), Sidebar
├── onboarding/   # WelcomeModal (branded setup with token input)
├── accounts/     # AccountSelector (multi-select with team grouping)
├── calendar/     # CalendarView (week-row layout, day detail panel)
├── timeline/     # ListView (date-grouped chronological list)
└── drafts/       # DraftCard, PlatformIcons (X, LinkedIn, Threads, etc.)
```

### Styling

- Tailwind v4 with `@theme` block in `src/index.css`
- Custom colors: `--color-accent` (#3B9AF8), surface colors, text colors
- Dark mode via `.dark` class on `<html>`, controlled by Zustand
- Account colors assigned from fixed palette based on account ID

## API Integration

Uses Typefully API v2:
- `GET /v2/social-sets` - List accessible accounts
- `GET /v2/social-sets/{id}/drafts?status=scheduled` - Get scheduled drafts

Auth: Bearer token in Authorization header

## State Persistence

Zustand persists to localStorage key `typefully-viewer-storage`:
- `token` - API key
- `selectedAccountIds` - Which accounts are selected
- `viewMode` - 'calendar' | 'list'
- `weekCount` - 1-5 weeks visible
- `theme` - 'light' | 'dark' | 'system'

## Design Decisions

- **Continuous week view** (not month grid) - More flexible, inspired by Ordinal
- **Color per account** - Consistent colors based on sorted account IDs
- **Click to open in Typefully** - Drafts link to `private_url` for editing
- **Auto-refresh** - Drafts refetch every 60 seconds

## Common Tasks

**Add a new UI component:** Create in `src/components/ui/`, use `cn()` from `lib/utils.ts` for class merging

**Add a new API endpoint:** Add method to `TypefullyClient` in `src/api/client.ts`, create React Query hook in `src/hooks/`

**Modify theme colors:** Edit `@theme` block in `src/index.css`

**Add new platform icon:** Add to `src/components/drafts/PlatformIcons.tsx`
