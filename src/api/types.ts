/**
 * Platform connection information for a social set.
 * Each social set can have multiple platforms connected.
 */
export interface SocialSetPlatform {
  /** Whether this platform is connected */
  connected: boolean;
  /** Platform-specific username (e.g., "@username" on X) */
  username?: string;
  /** URL to the profile image on this platform */
  profile_image_url?: string;
}

/**
 * A social set represents a Typefully account.
 *
 * Social sets can be personal accounts or belong to a team.
 * Each social set can have multiple social media platforms connected
 * (X, LinkedIn, Threads, Bluesky, Mastodon).
 *
 * @example
 * ```typescript
 * const account: SocialSet = {
 *   id: 123,
 *   username: "johndoe",
 *   name: "John Doe",
 *   profile_image_url: "https://...",
 *   team: { id: "team_abc", name: "Acme Inc" }
 * };
 * ```
 */
export interface SocialSet {
  /** Unique identifier for the social set */
  id: number;
  /** Primary username for the account */
  username: string;
  /** Display name for the account */
  name: string;
  /** URL to the account's profile image */
  profile_image_url: string;
  /** Team information if this is a team account, null for personal accounts */
  team: {
    id: string;
    name: string;
  } | null;
  /** X (Twitter) connection details */
  x?: SocialSetPlatform;
  /** LinkedIn connection details */
  linkedin?: SocialSetPlatform;
  /** Threads connection details */
  threads?: SocialSetPlatform;
  /** Bluesky connection details */
  bluesky?: SocialSetPlatform;
  /** Mastodon connection details */
  mastodon?: SocialSetPlatform;
}

/**
 * A draft represents a post in Typefully.
 *
 * Drafts go through several states: draft → scheduled → publishing → published.
 * Each draft can be configured to post to multiple platforms.
 *
 * @example
 * ```typescript
 * const draft: Draft = {
 *   id: 456,
 *   social_set_id: 123,
 *   status: 'scheduled',
 *   scheduled_date: '2024-01-15T10:00:00Z',
 *   preview: 'Check out our new feature...',
 *   x_post_enabled: true,
 *   linkedin_post_enabled: true,
 *   // ... other fields
 * };
 * ```
 */
export interface Draft {
  /** Unique identifier for the draft */
  id: number;
  /** ID of the social set this draft belongs to */
  social_set_id: number;
  /** Current status of the draft */
  status: 'draft' | 'scheduled' | 'published' | 'publishing' | 'error';
  /** ISO 8601 date string when the draft is scheduled to publish, null if not scheduled */
  scheduled_date: string | null;
  /** Text preview of the draft content */
  preview: string;
  /** Optional title for organizing drafts (not posted) */
  draft_title: string | null;
  /** URL to edit the draft in Typefully */
  private_url: string;
  /** Public share URL if sharing is enabled, null otherwise */
  share_url: string | null;
  /** ISO 8601 date string when the draft was created */
  created_at: string;
  /** ISO 8601 date string when the draft was last updated */
  updated_at: string;
  /** ISO 8601 date string when the draft was published, null if not published */
  published_at: string | null;
  /** Whether posting to X is enabled */
  x_post_enabled: boolean;
  /** Whether posting to LinkedIn is enabled */
  linkedin_post_enabled: boolean;
  /** Whether posting to Threads is enabled */
  threads_post_enabled: boolean;
  /** Whether posting to Bluesky is enabled */
  bluesky_post_enabled: boolean;
  /** Whether posting to Mastodon is enabled */
  mastodon_post_enabled: boolean;
  /** URL of the published post on X, null if not published */
  x_published_url: string | null;
  /** URL of the published post on LinkedIn, null if not published */
  linkedin_published_url: string | null;
  /** URL of the published post on Threads, null if not published */
  threads_published_url: string | null;
  /** URL of the published post on Bluesky, null if not published */
  bluesky_published_url: string | null;
  /** URL of the published post on Mastodon, null if not published */
  mastodon_published_url: string | null;
}

/**
 * Extended draft type with account information for display purposes.
 * Used in the UI to show which account a draft belongs to.
 */
export interface DraftWithAccount extends Draft {
  /** The social set this draft belongs to */
  account: SocialSet;
  /** Assigned color for visual identification in the UI */
  accountColor: string;
}

/**
 * Standard paginated response from the Typefully API.
 *
 * @typeParam T - The type of items in the results array
 *
 * @example
 * ```typescript
 * const response: PaginatedResponse<Draft> = {
 *   results: [draft1, draft2, draft3],
 *   total: 100,
 *   limit: 50,
 *   offset: 0
 * };
 * ```
 */
export interface PaginatedResponse<T> {
  /** Array of items for the current page */
  results: T[];
  /** Total number of items across all pages */
  total: number;
  /** Maximum number of items per page */
  limit: number;
  /** Number of items skipped (for pagination) */
  offset: number;
}

/**
 * Error response from the API.
 * Note: The TypefullyClient throws ApiError instances instead.
 */
export interface ApiError {
  /** HTTP status code */
  status: number;
  /** Error message */
  message: string;
}
