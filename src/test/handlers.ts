import { http, HttpResponse } from 'msw';

const POKEAPI = 'https://pokeapi.co/api/v2';

const NAMES: Record<number, string> = {
  1: 'bulbasaur',
  2: 'ivysaur',
  3: 'venusaur',
  25: 'pikachu',
  26: 'raichu',
};
const listResults = Array.from({ length: 1000 }, (_, i) => {
  const id = i + 1;
  return {
    name: NAMES[id] ?? `pokemon-${id}`,
    url: `${POKEAPI}/pokemon/${id}/`,
  };
});

export const handlers = [
  // список имён
  http.get(`${POKEAPI}/pokemon`, ({ request }) => {
    const url = new URL(request.url);
    const offset = Number(url.searchParams.get('offset') ?? 0);
    const limit = Number(url.searchParams.get('limit') ?? 12);
    const search = url.searchParams.get('search')?.toLowerCase() ?? '';

    let source = listResults;
    if (search) {
      source = listResults.filter((p) => p.name.toLowerCase().includes(search));
    }

    return HttpResponse.json({
      count: source.length,
      next: offset + limit < source.length ? '...' : null,
      previous: offset > 0 ? '...' : null,
      results: source.slice(offset, offset + limit),
    });
  }),

  // detail по id
  http.get(`${POKEAPI}/pokemon/:id`, ({ params }) => {
    const id = Number(params.id);
    if (!Number.isFinite(id) || id < 1 || id > 1000) {
      return HttpResponse.json({ detail: 'Not found' }, { status: 404 });
    }
    return HttpResponse.json({
      id,
      name: NAMES[id] ?? `pokemon-${id}`,
      sprites: { front_default: `https://example.com/sprites/${id}.png` },
      types: [{ type: { name: 'electric' } }],
      height: 4,
      weight: 60,
      abilities: [{ ability: { name: 'static' } }],
      stats: [
        { stat: { name: 'hp' }, base_stat: 35 },
        { stat: { name: 'attack' }, base_stat: 55 },
      ],
      base_experience: 112,
    });
  }),
];
