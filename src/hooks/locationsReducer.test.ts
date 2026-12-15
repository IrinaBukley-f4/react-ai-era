import { describe, expect, it } from 'vitest';
import { hydrateLocations, locationsReducer, type LocationsAction } from './useSavedLocations';
import type { SavedLocation } from '../utils/types';

const createMockLocation = (overrides: Partial<SavedLocation> = {}): SavedLocation => ({
  id: 'loc-1',
  name: 'Минск',
  country: 'Беларусь',
  latitude: 53.9,
  longitude: 27.56,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 18,
    code: 0,
    fetchedAt: 1700000000000,
  },
  ...overrides,
});

describe('hydrateLocations', () => {
  it('resets status to loading and clears weather and error on hydration', () => {
    const stored = [
      createMockLocation({
        status: 'success',
        error: 'Old error',
      }),
    ];

    const result = hydrateLocations(stored);

    expect(result).toEqual([
      {
        ...stored[0],
        status: 'loading',
        weather: undefined,
        error: undefined,
      },
    ]);
  });
});
describe('ADD', () => {
  it('prepends a new location when coordinates do not match existing items', () => {
    const existing = createMockLocation({ id: 'loc-1', latitude: 53.9, longitude: 27.56 });
    const incoming = createMockLocation({
      id: 'loc-2',
      name: 'Лондон',
      latitude: 51.5,
      longitude: -0.12,
    });

    const nextState = locationsReducer([existing], { type: 'ADD', payload: incoming });

    expect(nextState).toEqual([incoming, existing]);
  });

  it('ignores duplicate location when coordinates are within 0.01 tolerance', () => {
    const existing = createMockLocation({ id: 'loc-1', latitude: 53.9, longitude: 27.56 });
    const duplicate = createMockLocation({
      id: 'loc-2',
      latitude: 53.905,
      longitude: 27.565,
    });

    const state = [existing];
    const nextState = locationsReducer(state, { type: 'ADD', payload: duplicate });

    expect(nextState).toBe(state);
  });
});

describe('REMOVE', () => {
  it('removes location with matching id', () => {
    const first = createMockLocation({ id: 'loc-1' });
    const second = createMockLocation({ id: 'loc-2', name: 'Токио' });

    const nextState = locationsReducer([first, second], {
      type: 'REMOVE',
      payload: 'loc-1',
    });

    expect(nextState).toEqual([second]);
  });

  it('keeps items unchanged when id is not found', () => {
    const first = createMockLocation({ id: 'loc-1' });
    const nextState = locationsReducer([first], {
      type: 'REMOVE',
      payload: 'unknown-id',
    });

    expect(nextState).toEqual([first]);
  });
});

describe('REQUEST_REFETCH', () => {
  it('sets status to loading and clears error for matching id', () => {
    const target = createMockLocation({
      id: 'loc-1',
      status: 'error',
      error: 'Ошибка сети',
    });
    const other = createMockLocation({ id: 'loc-2', status: 'success' });

    const nextState = locationsReducer([target, other], {
      type: 'REQUEST_REFETCH',
      payload: 'loc-1',
    });

    expect(nextState[0]).toEqual({
      ...target,
      status: 'loading',
      error: undefined,
    });
    expect(nextState[1]).toBe(other);
  });
});

describe('FETCH_SUCCESS', () => {
  it('updates weather, sets status to success and clears error for matching id', () => {
    const target = createMockLocation({
      id: 'loc-1',
      status: 'loading',
      error: 'Previous error',
    });
    const other = createMockLocation({ id: 'loc-2', status: 'loading' });
    const freshWeather = { tempC: 22, code: 1, fetchedAt: 1700000050000 };

    const nextState = locationsReducer([target, other], {
      type: 'FETCH_SUCCESS',
      payload: { id: 'loc-1', weather: freshWeather },
    });

    expect(nextState[0]).toEqual({
      ...target,
      status: 'success',
      weather: freshWeather,
      error: undefined,
    });
    expect(nextState[1]).toBe(other);
  });
});

describe('FETCH_ERROR', () => {
  it('sets error message and status to error for matching id', () => {
    const target = createMockLocation({ id: 'loc-1', status: 'loading' });
    const other = createMockLocation({ id: 'loc-2', status: 'success' });

    const nextState = locationsReducer([target, other], {
      type: 'FETCH_ERROR',
      payload: { id: 'loc-1', error: 'Сервис недоступен' },
    });

    expect(nextState[0]).toEqual({
      ...target,
      status: 'error',
      error: 'Сервис недоступен',
    });
    expect(nextState[1]).toBe(other);
  });
});

describe('default', () => {
  it('returns current state unchanged for unknown action type', () => {
    const state = [createMockLocation()];
    const unknownAction = { type: 'UNKNOWN_ACTION' } as unknown as LocationsAction;

    const nextState = locationsReducer(state, unknownAction);

    expect(nextState).toBe(state);
  });
});
