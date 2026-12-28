import { describe, it, expect } from 'vitest';
import { fetchCharactersByPage, fetchPokemonBySearch, fetchPokemonDetail } from './characters';
import { http, HttpResponse } from 'msw';
import { server } from '../test/setup';

describe('pokemon API - fetch & search', () => {
  it('fetchCharactersByPage(1) → count=1000, results.length=12', async () => {
    const res = await fetchCharactersByPage(1);

    expect(res.count).toBe(1000);
    expect(res.results).toHaveLength(12);
    expect(res.results[0].name).toBe('bulbasaur');
  });

  it('2. fetchCharactersByPage(2) → другие id (offset 12)', async () => {
    const res = await fetchCharactersByPage(2);

    expect(res.results).toHaveLength(12);
    expect(res.results[0].name).toBe('pokemon-13');
    expect(res.results[0].name).not.toBe('bulbasaur');
  });

  it('fetchPokemonBySearch("pika", 1) → есть pikachu, count = число совпадений', async () => {
    const res = await fetchPokemonBySearch('pika', 1);

    expect(res.count).toBe(1);
    expect(res.results).toHaveLength(1);
    expect(res.results[0].name).toBe('pikachu');
  });

  it('fetchPokemonBySearch("zzz", 1) → results = []', async () => {
    const res = await fetchPokemonBySearch('zzz', 1);

    expect(res.count).toBe(0);
    expect(res.results).toEqual([]);
  });
});

describe('pokemon API - details', () => {
  it('fetchPokemonDetail("25") → name, types, height, weight, abilities, stats', async () => {
    const res = await fetchPokemonDetail('25');

    expect(res.name).toBe('pikachu');
    expect(res.types).toContain('electric');
    expect(res.abilities).toContain('static');
  });

  it('fetchPokemonDetail("99999") → бросает Pokémon not found', async () => {
    await expect(fetchPokemonDetail('99999')).rejects.toThrow(/Pokémon not found/iu);
  });
  it('fetchCharactersByPage: image = "" если sprites.front_default отсутствует', async () => {
    server.use(
      http.get('https://pokeapi.co/api/v2/pokemon/:id', () =>
        HttpResponse.json({ id: 1, name: 'bulbasaur', sprites: {} }),
      ),
    );

    const res = await fetchCharactersByPage(1);

    expect(res.results[0].image).toBe('');
  });
  it('fetchPokemonDetail: detail без types/abilities/stats/sprites', async () => {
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
});

describe('pokemon API - details', () => {
  it('fetchPokemonDetail("0") → 404', async () => {
    await expect(fetchPokemonDetail('0')).rejects.toThrow(/Pokémon not found/iu);
  });

  it('fetchPokemonDetail("abc") → 404', async () => {
    await expect(fetchPokemonDetail('abc')).rejects.toThrow(/Pokémon not found/iu);
  });
});
