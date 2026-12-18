import { useEffect, useState } from 'react';
import type { Character } from '../types';
import { fetchPokemonBySearch, fetchCharactersByPage } from '../api/characters';

interface UseCharactersProps {
  characters: Character[];
  totalCount: number;
  loading: boolean;
  error: string | null;
}

export const useCharacters = (page: number, search: string): UseCharactersProps => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setLoading(true);
    // oxlint-disable-next-line react/set-state-in-effect
    setError(null);

    const controller = new AbortController();

    const promise = search ? fetchPokemonBySearch(search, page) : fetchCharactersByPage(page);

    promise
      .then((data) => {
        if (!controller.signal.aborted) {
          setCharacters(data.results);
          setTotalCount(data.count);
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
  }, [page, search]);

  return { characters, totalCount, loading, error };
};
