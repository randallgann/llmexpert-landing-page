'use client';

import { useState, useEffect } from 'react';
import { getApiUrl, buildApiUrl } from '@/lib/get-api-url';
import { API_AUTH_LOGIN_PATH, API_AUTH_SIGNUP_PATH, API_ADMIN_PATH } from '@/lib/config';

interface Config {
  apiServiceUrl: string;
  loginUrl: string;
  signupUrl: string;
  adminUrl: string;
}

interface UseConfigResult {
  config: Config | null;
  loading: boolean;
  error: string | null;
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
        loginUrl: buildApiUrl(API_AUTH_LOGIN_PATH),
        signupUrl: buildApiUrl(API_AUTH_SIGNUP_PATH),
        adminUrl: buildApiUrl(API_ADMIN_PATH),
      });
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load configuration');
      setLoading(false);
    }
  }, []);

  return { config, loading, error };
}
