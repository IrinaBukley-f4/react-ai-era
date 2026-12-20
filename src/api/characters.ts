import type { Character, CharacterResponse, Pokemon } from '../types';

const LIMIT = 12;
const ALL_URL = 'https://pokeapi.co/api/v2/pokemon?limit=1000';

let allNamesCache: { id: number; name: string; url: string }[] | null = null;

// только для тестов: сбрасывает кэш между прогонами
export function resetCache() {
  allNamesCache = null;
}

async function getAllNames() {
  if (allNamesCache) return allNamesCache;
  const res = await fetch(ALL_URL);
  if (!res.ok) throw new Error('Failed to load Pokémon list');
  const data = await res.json();
  allNamesCache = data.results.map((r: Pokemon, i: number) => ({
    id: i + 1,
    name: r.name,
    url: r.url,
  }));
  return allNamesCache!;
}

async function hydrate(ids: { id: number; name: string }[]): Promise<CharacterResponse> {
  const results = await Promise.all(
    ids.map(async (p) => {
      const detailRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${p.id}`);
      const detail = await detailRes.json();
      return {
        id: detail.id,
        name: detail.name,
        image: detail.sprites.front_default ?? '',
      };
    }),
  );
  return { count: ids.length, results, next: null, previous: null };
}

export const fetchCharactersByPage = async (page: number): Promise<CharacterResponse> => {
  const all = await getAllNames();
  const slice = all.slice((page - 1) * LIMIT, page * LIMIT);
  const res = await hydrate(slice);
  return { ...res, count: all.length };
};

export const fetchPokemonBySearch = async (
  search: string,
  page: number,
): Promise<CharacterResponse> => {
  const q = search.trim().toLowerCase();
  const all = await getAllNames();
  const filtered = q ? all.filter((p) => p.name.toLowerCase().includes(q)) : all;
  const slice = filtered.slice((page - 1) * LIMIT, page * LIMIT);
  const results = await Promise.all(
    slice.map(async (p) => {
      const detailRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${p.id}`);
      const detail = await detailRes.json();
      return {
        id: detail.id,
        name: detail.name,
        image: detail.sprites.front_default ?? '',
      };
    }),
  );
  return { count: filtered.length, results, next: null, previous: null };
};

export const fetchPokemonDetail = async (id: string): Promise<Character> => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
  if (!res.ok) throw new Error('Pokémon not found');
  const detail = await res.json();
  return {
    id: detail.id,
    name: detail.name,
    image: detail.sprites.front_default ?? '',
    types: detail.types?.map((t: { type: { name: string } }) => t.type.name) ?? [],
    height: detail.height,
    weight: detail.weight,
    abilities: detail.abilities?.map((a: { ability: { name: string } }) => a.ability.name) ?? [],
    stats:
      detail.stats?.map((s: { stat: { name: string }; base_stat: number }) => ({
        name: s.stat.name,
        value: s.base_stat,
      })) ?? [],
    baseExperience: detail.base_experience,
  };
};
