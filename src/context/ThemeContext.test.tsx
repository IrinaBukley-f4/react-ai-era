// src/context/ThemeContext.test.tsx
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { ThemeContextProvider, useTheme } from './ThemeContext';

describe('ThemeContext', () => {
  it('defaults to light', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => <ThemeContextProvider>{children}</ThemeContextProvider>,
    });
    expect(result.current.mode).toBe('light');
  });

  it('toggles to dark and persists', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => <ThemeContextProvider>{children}</ThemeContextProvider>,
    });
    act(() => result.current.toggleTheme());
    expect(result.current.mode).toBe('dark');
    expect(localStorage.getItem('shop:theme')).toBe('dark');
  });

  it('throws outside provider', () => {
    expect(() => renderHook(() => useTheme())).toThrow();
  });

  it('initializes from localStorage dark', () => {
    localStorage.setItem('shop:theme', 'dark');
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => <ThemeContextProvider>{children}</ThemeContextProvider>,
    });
    expect(result.current.mode).toBe('dark');
  });
  it('sets colorScheme on documentElement', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => <ThemeContextProvider>{children}</ThemeContextProvider>,
    });
    act(() => result.current.toggleTheme());
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });
});
