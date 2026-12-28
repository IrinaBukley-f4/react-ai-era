import type { ThemeMode } from '../store/types';

export const lightTheme = {
  colors: {
    text: '#1F2937',
    muted: '#6B7280',
    bg: '#FAFAF8',
    surface: '#FFFFFF',
    border: '#E5E7EB',
    accent: '#C26D4F',
    accentHover: '#A85A3E',
  },
  radius: {
    sm: '6px',
    md: '10px',
    lg: '16px',
  },
  logoBg: 'transparent',
};

export const darkTheme = {
  colors: {
    text: '#F3F4F6',
    muted: '#9CA3AF',
    bg: '#111827',
    surface: '#1F2937',
    border: '#374151',
    accent: '#E08B6B',
    accentHover: '#C26D4F',
  },
  radius: {
    sm: '6px',
    md: '10px',
    lg: '16px',
  },
  logoBg: 'rgba(245, 241, 234, 0.92)',
};

export type Theme = typeof lightTheme;

export const themes: Record<ThemeMode, Theme> = {
  light: lightTheme,
  dark: darkTheme,
};
