/**
 * Dynamic API URL detection based on hostname
 *
 * This determines the API service URL based on the current browser environment:
 * - localhost: Uses port 3001 for local development
 * - All other environments: Uses current origin + /api prefix
 */

export function getApiUrl(): string {
  if (typeof window === 'undefined') {
    // Server-side rendering - return empty string or use env var
    return process.env.NEXT_PUBLIC_API_URL || '';
  }

  if (window.location.hostname === 'localhost') {
    // Local development - API runs on port 3001, no /api prefix needed
    return 'http://localhost:3001';
  }

  // All other environments (production, SIT, minikube, etc.)
  // Use the browser's current origin + /api - this automatically handles:
  // - Protocol (http/https)
  // - Hostname (llmexpert.io, sit.llmexpert.io, rag-widget.local, etc.)
  // - Port (if any)
  return `${window.location.origin}/api`;
}

/**
 * Build full URL for an API endpoint
 */
export function buildApiUrl(path: string): string {
  const baseUrl = getApiUrl();
  return `${baseUrl}${path}`;
}
