import type { SocialSet, Draft, PaginatedResponse } from './types';

/**
 * Base URL for the Typefully API v2.
 * @see https://typefully.com/docs/api
 */
const API_BASE = 'https://api.typefully.com/v2';

/**
 * Custom error class for API errors.
 * Includes the HTTP status code for error handling.
 *
 * @example
 * ```typescript
 * try {
 *   const drafts = await client.getScheduledDrafts(123);
 * } catch (error) {
 *   if (error instanceof ApiError) {
 *     if (error.status === 401) {
 *       console.log('Invalid or expired API token');
 *     } else if (error.status === 404) {
 *       console.log('Social set not found');
 *     }
 *   }
 * }
 * ```
 */
export class ApiError extends Error {
  /** HTTP status code of the failed request */
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

/**
 * Client for interacting with the Typefully API.
 *
 * Provides methods for fetching social sets (accounts) and their scheduled drafts.
 * All requests are authenticated using a Bearer token.
 *
 * @example
 * ```typescript
 * // Initialize the client with your API token
 * const client = new TypefullyClient('your-api-token');
 *
 * // Fetch all accessible accounts
 * const { results: accounts } = await client.getSocialSets();
 *
 * // Fetch scheduled drafts for a specific account
 * const { results: drafts } = await client.getScheduledDrafts(accounts[0].id);
 * ```
 *
 * @see https://typefully.com/docs/api for API documentation
 * @see https://typefully.com/settings/api to generate an API token
 */
export class TypefullyClient {
  private token: string;

  /**
   * Creates a new TypefullyClient instance.
   *
   * @param token - Your Typefully API token (Bearer token)
   *
   * @example
   * ```typescript
   * const client = new TypefullyClient('tfp_xxxxxxxxxxxxxxxxxxxx');
   * ```
   */
  constructor(token: string) {
    this.token = token;
  }

  /**
   * Internal method to make authenticated requests to the API.
   *
   * @param endpoint - The API endpoint path (e.g., '/social-sets')
   * @param params - Optional query parameters to include in the request
   * @returns The parsed JSON response
   * @throws {ApiError} When the request fails with a non-2xx status code
   */
  private async fetch<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${API_BASE}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    }

    const res = await fetch(url.toString(), {
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const text = await res.text();
      throw new ApiError(res.status, text || `HTTP ${res.status}`);
    }

    return res.json();
  }

  /**
   * Fetches all social sets (accounts) accessible with the current API token.
   *
   * Social sets represent Typefully accounts, which can be personal accounts
   * or team accounts. Each social set can have multiple connected platforms
   * (X, LinkedIn, Threads, Bluesky, Mastodon).
   *
   * @returns Paginated response containing social sets
   *
   * @example
   * ```typescript
   * const { results, total } = await client.getSocialSets();
   *
   * results.forEach(account => {
   *   console.log(`${account.name} (@${account.username})`);
   *   if (account.team) {
   *     console.log(`  Team: ${account.team.name}`);
   *   }
   * });
   * ```
   *
   * @see https://typefully.com/docs/api#social-sets
   */
  async getSocialSets(): Promise<PaginatedResponse<SocialSet>> {
    return this.fetch('/social-sets', { limit: '50' });
  }

  /**
   * Fetches scheduled drafts for a specific social set.
   *
   * Returns drafts that are scheduled for future publishing, ordered by
   * their scheduled date (earliest first). Use this to build calendar views
   * or scheduling overviews.
   *
   * @param socialSetId - The ID of the social set to fetch drafts for
   * @returns Paginated response containing scheduled drafts
   *
   * @example
   * ```typescript
   * const { results: drafts } = await client.getScheduledDrafts(123);
   *
   * drafts.forEach(draft => {
   *   console.log(`${draft.scheduled_date}: ${draft.preview}`);
   *
   *   // Check which platforms this draft will be posted to
   *   const platforms = [];
   *   if (draft.x_post_enabled) platforms.push('X');
   *   if (draft.linkedin_post_enabled) platforms.push('LinkedIn');
   *   console.log(`  Platforms: ${platforms.join(', ')}`);
   *
   *   // Open the draft in Typefully for editing
   *   console.log(`  Edit: ${draft.private_url}`);
   * });
   * ```
   *
   * @see https://typefully.com/docs/api#drafts
   */
  async getScheduledDrafts(socialSetId: number): Promise<PaginatedResponse<Draft>> {
    return this.fetch(`/social-sets/${socialSetId}/drafts`, {
      status: 'scheduled',
      limit: '50',
      order_by: 'scheduled_date',
    });
  }

  /**
   * Fetches published drafts for a specific social set.
   *
   * Returns drafts that have been published, ordered by their publish date
   * (most recent first). Use this to show past posts in calendar views.
   *
   * @param socialSetId - The ID of the social set to fetch drafts for
   * @returns Paginated response containing published drafts
   */
  async getPublishedDrafts(socialSetId: number): Promise<PaginatedResponse<Draft>> {
    return this.fetch(`/social-sets/${socialSetId}/drafts`, {
      status: 'published',
      limit: '50',
      order_by: '-published_at',
    });
  }

  /**
   * Validates the API token by attempting to fetch social sets.
   *
   * Useful for verifying a token during onboarding before storing it.
   * A successful call means the token is valid and has API access.
   *
   * @returns `true` if the token is valid, `false` otherwise
   *
   * @example
   * ```typescript
   * const client = new TypefullyClient(userProvidedToken);
   *
   * if (await client.validateToken()) {
   *   // Token is valid, store it and proceed
   *   saveToken(userProvidedToken);
   * } else {
   *   // Token is invalid, show error to user
   *   showError('Invalid API token. Please check and try again.');
   * }
   * ```
   */
  async validateToken(): Promise<boolean> {
    try {
      await this.getSocialSets();
      return true;
    } catch {
      return false;
    }
  }
}
