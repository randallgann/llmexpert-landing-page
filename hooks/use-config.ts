'use client';

import { useState, useEffect } from 'react';
import { API_AUTH_LOGIN_PATH, API_AUTH_SIGNUP_PATH, API_ADMIN_PATH } from '@/lib/config';

interface Config {
  apiServiceUrl: string;
  loginUrl: string;
  signupUrl: string;
  adminUrl: string;
  walkthroughVideoId: string;
}

interface UseConfigResult {
  config: Config | null;
  loading: boolean;
  error: string | null;
}

/** Detect API base URL from browser environment */
function getApiUrl(): string {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_API_URL || '';
  }
  if (window.location.hostname === 'localhost') {
    return 'http://localhost:3001';
  }
  return `${window.location.origin}/api`;
}

/**
 * React hook for accessing configuration
 * Provides dynamic API URLs based on current environment
 */
export function useConfig(): UseConfigResult {
  const [config, setConfig] = useState<Config | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const apiServiceUrl = getApiUrl();

      setConfig({
        apiServiceUrl,
        loginUrl: `${apiServiceUrl}${API_AUTH_LOGIN_PATH}`,
        signupUrl: `${apiServiceUrl}${API_AUTH_SIGNUP_PATH}`,
        adminUrl: `${apiServiceUrl}${API_ADMIN_PATH}`,
        walkthroughVideoId: process.env.NEXT_PUBLIC_WALKTHROUGH_VIDEO_ID || '',
      });
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load configuration');
      setLoading(false);
    }
  }, []);

  return { config, loading, error };
}
