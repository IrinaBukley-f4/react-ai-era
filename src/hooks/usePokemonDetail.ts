/* eslint-disable react/set-state-in-effect */
import { useState, useEffect } from 'react';
import type { Character } from '../types';
import { fetchPokemonDetail } from '../api/characters';

export function usePokemonDetail(id: string | null): {
  detail: Character | null;
  loading: boolean;
  error: string | null;
} {
  const [detail, setDetail] = useState<Character | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setDetail(null);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);

    const controller = new AbortController();
    fetchPokemonDetail(id)
      .then((data) => {
        if (!controller.signal.aborted) {
          setDetail(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [id]);

  return { detail, loading, error };
}
