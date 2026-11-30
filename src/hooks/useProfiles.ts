'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ProfilesApiResponse } from '@/lib/profile-types';

export async function fetchProfiles(): Promise<ProfilesApiResponse> {
  const response = await fetch('/api/profiles', { cache: 'no-store' });
  if (!response.ok) throw new Error(`Profile API returned ${response.status}`);
  return (await response.json()) as ProfilesApiResponse;
}

const message = (error: unknown) =>
  error instanceof Error ? error.message : 'Unable to load profile data';

export function useProfiles() {
  const [data, setData] = useState<ProfilesApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // First load: state changes only once the request settles.
  useEffect(() => {
    let cancelled = false;
    fetchProfiles()
      .then((payload) => {
        if (cancelled) return;
        setData(payload);
        setError(null);
      })
      .catch((e) => {
        if (!cancelled) setError(message(e));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setData(await fetchProfiles());
      setError(null);
    } catch (e) {
      setError(message(e));
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, refresh };
}
