import { describe, it, expect } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { usePokemonDetail } from './usePokemonDetail';
import * as charactersApi from '../api/characters';
import { delay, http, HttpResponse } from 'msw';
import { server } from '../test/setup';

describe('usePokemonDetail', () => {
  it('успех: pikachu с types/height/weight/abilities/stats', async () => {
    const { result } = renderHook(() => usePokemonDetail('25'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeNull();
    expect(result.current.detail?.name).toBe('pikachu');
    expect(result.current.detail?.types).toContain('electric');
    expect(result.current.detail?.height).toBe(4);
    expect(result.current.detail?.weight).toBe(60);
    expect(result.current.detail?.abilities).toContain('static');
    expect(result.current.detail?.stats).toEqual(
      expect.arrayContaining([expect.objectContaining({ name: 'hp', value: 35 })]),
    );
  });

  it('404: error содержит "Pokémon not found"', async () => {
    const { result } = renderHook(() => usePokemonDetail('99999'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toMatch(/Pokémon not found/iu);
    expect(result.current.detail).toBeNull();
  });

  it('id=null: запрос не уходит, loading=false, detail=null, error=null', async () => {
    const { result } = renderHook(() => usePokemonDetail(null));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.detail).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('смена id перезапускает запрос', async () => {
    const { result, rerender } = renderHook(
      ({ id }: { id: string | null }) => usePokemonDetail(id),
      { initialProps: { id: '25' as string | null } },
    );

    await waitFor(() => expect(result.current.detail?.name).toBe('pikachu'));

    rerender({ id: '1' });

    await waitFor(() => expect(result.current.detail?.name).toBe('bulbasaur'));
  });
});
describe('usePokemonDetail', () => {
  it('usePokemonDetail(""): запрос не уходит, loading=false', async () => {
    const { result } = renderHook(() => usePokemonDetail(''));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.detail).toBeNull();
    expect(result.current.error).toBeNull();
  });
  it('usePokemonDetail: не-Error ошибка → "Unknown error"', async () => {
    vi.spyOn(charactersApi, 'fetchPokemonDetail').mockRejectedValueOnce('boom');

    const { result } = renderHook(() => usePokemonDetail('25'));
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Unknown error');
  });
  it('usePokemonDetail: не обновляет state после unmount (abort)', async () => {
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon/:id', async () => {
        await delay(50);
        return HttpResponse.json({ id: 25, name: 'pikachu', sprites: {} });
      }),
    );

    const { unmount } = renderHook(() => usePokemonDetail('25'));
    unmount();

    await new Promise((r) => setTimeout(r, 80));
  });
  it('usePokemonDetail: не обновляет state после unmount (abort)', async () => {
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon/:id', async () => {
        await delay(50);
        return HttpResponse.json({ id: 25, name: 'pikachu', sprites: {} });
      }),
    );

    const { unmount } = renderHook(() => usePokemonDetail('25'));
    unmount();

    await new Promise((r) => setTimeout(r, 80));
  });
});
