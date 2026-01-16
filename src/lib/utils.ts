import { clsx, type ClassValue } from 'clsx';
import type { Draft } from '../api/types';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Get the display date for a draft (published_at for published, scheduled_date otherwise) */
export function getDraftDisplayDate(draft: Draft): string | null {
  if (draft.status === 'published') {
    return draft.published_at;
  }
  return draft.scheduled_date;
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}
