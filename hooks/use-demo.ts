'use client';

import { useState } from 'react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type DemoStep = 'idle' | 'loading' | 'ready' | 'error';
export type DemoErrorCode = 'no-captions' | 'rate-limited' | 'unknown' | null;

interface DemoState {
  step: DemoStep;
  demoWidgetId: string | null;
  errorCode: DemoErrorCode;
}

interface UseDemoResult extends DemoState {
  startDemo: (youtubeUrl: string) => Promise<void>;
}

// ---------------------------------------------------------------------------
// API URL helper (mirrors use-config.ts getApiUrl — local copy for portability)
// ---------------------------------------------------------------------------

function getApiUrl(): string {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_API_URL || '';
  }
  if (window.location.hostname === 'localhost') {
    return 'http://localhost:3001';
  }
  return `${window.location.origin}/api`;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * useDemo — manages the paste-URL demo flow state.
 *
 * step:         'idle' → 'loading' → 'ready'   (success path)
 *               'idle' → 'loading' → 'error'   (error path)
 * demoWidgetId: non-null when step === 'ready'
 * errorCode:    non-null when step === 'error'
 *   'no-captions'  — 422: captions not available for this video
 *   'rate-limited' — 429: anonymous IP quota exceeded
 *   'unknown'      — network failure or unexpected error
 *
 * Usage:
 *   const { step, demoWidgetId, errorCode, startDemo } = useDemo();
 *   await startDemo('https://www.youtube.com/watch?v=...');
 */
export function useDemo(): UseDemoResult {
  const [state, setState] = useState<DemoState>({
    step: 'idle',
    demoWidgetId: null,
    errorCode: null,
  });

  const startDemo = async (youtubeUrl: string): Promise<void> => {
    setState({ step: 'loading', demoWidgetId: null, errorCode: null });

    try {
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/v1/demo/paste-url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ youtubeUrl }),
      });

      if (res.status === 422) {
        setState({ step: 'error', demoWidgetId: null, errorCode: 'no-captions' });
        return;
      }

      if (res.status === 429) {
        setState({ step: 'error', demoWidgetId: null, errorCode: 'rate-limited' });
        return;
      }

      if (!res.ok) {
        setState({ step: 'error', demoWidgetId: null, errorCode: 'unknown' });
        return;
      }

      const body = await res.json() as { status: string; data: { demoWidgetId: string } };
      setState({
        step: 'ready',
        demoWidgetId: body.data.demoWidgetId,
        errorCode: null,
      });
    } catch {
      setState({ step: 'error', demoWidgetId: null, errorCode: 'unknown' });
    }
  };

  return { ...state, startDemo };
}
