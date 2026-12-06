import { describe, expect, it } from 'vitest';
import {
  persistThemePreference,
  readThemePreference,
  resolveTheme,
  THEME_STORAGE_KEY,
} from './theme';

describe('theme preference helpers', () => {
  it('resolves system preference and explicit light/dark values', () => {
    expect(resolveTheme('system', 'dark')).toBe('dark');
    expect(resolveTheme('system', 'light')).toBe('light');
    expect(resolveTheme('light', 'dark')).toBe('light');
    expect(resolveTheme('dark', 'light')).toBe('dark');
  });

  it('reads and persists only a visual preference', () => {
    let value: string | null = null;
    const storage = {
      getItem: (key: string) => (key === THEME_STORAGE_KEY ? value : null),
      setItem: (key: string, next: string) => {
        if (key === THEME_STORAGE_KEY) value = next;
      },
    };
    expect(readThemePreference(storage)).toBe('system');
    expect(persistThemePreference(storage, 'dark')).toBe(true);
    expect(value).toBe('dark');
    expect(readThemePreference(storage)).toBe('dark');
  });

  it('falls back safely when browser storage is unavailable or throws', () => {
    expect(readThemePreference(null)).toBe('system');
    expect(
      readThemePreference({
        getItem: () => {
          throw new Error('blocked');
        },
      }),
    ).toBe('system');
    expect(
      persistThemePreference(
        {
          setItem: () => {
            throw new Error('blocked');
          },
        },
        'light',
      ),
    ).toBe(false);
  });
});
