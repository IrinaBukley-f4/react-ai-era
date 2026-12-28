export type Pokemon = {
  id: number;
  name: string;
  url: string;
};

export type PokemonListResponse = {
  count: number;
  resuts: [];
};

export type Character = {
  id: number;
  name: string;
  image: string;
  types?: string[];
  height?: number;
  weight?: number;
  abilities?: string[];
  stats?: { name: string; value: number }[];
  baseExperience?: number;
};

export type CharacterResponse = {
  count: number;
  results: Character[];
  next: string | null;
  previous: string | null;
};
