import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

beforeEach(() => {
  window.localStorage.clear();
});
describe('useLocalStorage', () => {
  const TEST_KEY = 'test_storage_key';

  it('returns tuple [value, setValue] and uses initialValue when storage is empty', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, ['default']));

    expect(Array.isArray(result.current)).toBe(true);
    expect(result.current[0]).toEqual(['default']);
    expect(typeof result.current[1]).toBe('function');
  });

  it('reads existing parsed JSON value from localStorage on mount', () => {
    window.localStorage.setItem(TEST_KEY, JSON.stringify({ city: 'Минск', count: 2 }));

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, { city: '', count: 0 }));

    expect(result.current[0]).toEqual({ city: 'Минск', count: 2 });
  });

  it('updates state and persists serialized value to localStorage on setter call', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, 10));

    act(() => {
      result.current[1](42);
    });

    expect(result.current[0]).toBe(42);
    expect(window.localStorage.getItem(TEST_KEY)).toBe('42');
  });
});

describe('useLocalStorage', () => {
  const TEST_KEY = 'test_storage_key';

  it('supports functional updater in setter', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, 5));

    act(() => {
      result.current[1]((prev) => prev + 3);
    });

    expect(result.current[0]).toBe(8);
    expect(window.localStorage.getItem(TEST_KEY)).toBe('8');
  });

  it('returns initialValue and removes corrupted JSON entry from localStorage', () => {
    window.localStorage.setItem(TEST_KEY, '{invalid-json:');

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, 'fallback'));

    expect(result.current[0]).toBe('fallback');
    expect(window.localStorage.getItem(TEST_KEY)).toBe(JSON.stringify('fallback'));
  });
});
