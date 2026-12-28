import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../test/setup';
import { useCharacters } from './useCharacters';
import { renderHook, waitFor } from '@testing-library/react';
import { fetchCharactersByPage, fetchPokemonDetail, resetCache } from '../api/characters';
import { vi } from 'vitest';
import * as api from '../api/characters';
import * as charactersApi from '../api/characters';

beforeEach(() => {
  resetCache();
});
describe('useCharacters - pages & search', () => {
  it('страница 1 без поиска: 12 персонажей, totalCount=1000', async () => {
    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeNull();
    expect(result.current.characters).toHaveLength(12);
    expect(result.current.totalCount).toBe(1000);
    expect(result.current.characters[0].name).toBe('bulbasaur');
  });

  it('страница 2: offset=12, другие id', async () => {
    const { result } = renderHook(() => useCharacters(2, ''));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.characters).toHaveLength(12);
    expect(result.current.characters[0].name).toBe('pokemon-13');
  });

  it('поиск "pika": есть pikachu, totalCount=1', async () => {
    const { result } = renderHook(() => useCharacters(1, 'pika'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.totalCount).toBe(1);
    expect(result.current.characters).toHaveLength(1);
    expect(result.current.characters[0].name).toBe('pikachu');
  });

  it('поиск "zzz": пустой список, без ошибки', async () => {
    const { result } = renderHook(() => useCharacters(1, 'zzz'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.characters).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.error).toBeNull();
  });
});

describe('useCharacters - error & rerender', () => {
  it('ошибка сервера: error заполнен, loading=false', async () => {
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon', () =>
        HttpResponse.json({ detail: 'Server error' }, { status: 500 }),
      ),
    );

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeTruthy();
    expect(result.current.characters).toEqual([]);
  });

  it('смена page/search перезапускает запрос', async () => {
    const { result, rerender } = renderHook(
      ({ page, search }: { page: number; search: string }) => useCharacters(page, search),
      { initialProps: { page: 1, search: '' } },
    );

    await waitFor(() => expect(result.current.characters[0].name).toBe('bulbasaur'));

    rerender({ page: 2, search: '' });

    await waitFor(() => expect(result.current.characters[0].name).toBe('pokemon-13'));
  });

  it('useCharacters: не-Error ошибка → "Unknown error"', async () => {
    vi.spyOn(api, 'fetchCharactersByPage').mockRejectedValueOnce('boom');

    const { result } = renderHook(() => useCharacters(1, ''));
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Unknown error');
  });
});

describe('useCharacters', () => {
  it('fetchPokemonDetail: пустой detail-ответ → пустые массивы и image=""', async () => {
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon/:id', () =>
        HttpResponse.json({
          id: 1,
          name: 'bulbasaur',
          sprites: {},
        }),
      ),
    );

    const res = await fetchPokemonDetail('1');

    expect(res.image).toBe('');
    expect(res.types).toEqual([]);
    expect(res.abilities).toEqual([]);
    expect(res.stats).toEqual([]);
    expect(res.baseExperience).toBeUndefined();
  });

  it('fetchPokemonDetail("0") → 404 Pokémon not found', async () => {
    await expect(fetchPokemonDetail('0')).rejects.toThrow(/Pokémon not found/iu);
  });

  it('fetchPokemonDetail("abc") → 404 Pokémon not found', async () => {
    await expect(fetchPokemonDetail('abc')).rejects.toThrow(/Pokémon not found/iu);
  });

  it('fetchCharactersByPage: detail без sprites → image=""', async () => {
    resetCache();
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon/:id', () =>
        HttpResponse.json({ id: 1, name: 'bulbasaur', sprites: {} }),
      ),
    );

    const res = await fetchCharactersByPage(1);

    expect(res.results[0].image).toBe('');
  });
});

describe('useCharacters', () => {
  it('useCharacters: не-Error ошибка → "Unknown error"', async () => {
    vi.spyOn(charactersApi, 'fetchCharactersByPage').mockRejectedValueOnce('boom');

    const { result } = renderHook(() => useCharacters(1, ''));
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Unknown error');
  });
  it('useCharacters: не-Error ошибка → "Unknown error"', async () => {
    vi.spyOn(charactersApi, 'fetchCharactersByPage').mockRejectedValueOnce('boom');

    const { result } = renderHook(() => useCharacters(1, ''));
    await waitFor(() => expect(result.current.loading).toBe(false));
  });
});
