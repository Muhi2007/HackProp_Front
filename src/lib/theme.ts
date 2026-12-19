export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'azercell-theme';
export const DEFAULT_THEME: ThemeMode = 'dark';

export type ArtworkKey = 'accountHeader' | 'authConnectivity' | 'assistantHeader';

export const THEME_ARTWORK: Record<ArtworkKey, Record<ThemeMode, string>> = {
  accountHeader: {
    dark: '/src/assets/images/account_header_background_1797668458935.jpg',
    light: '/src/assets/images/account_header_bg_light_1797672865152.jpg',
  },
  authConnectivity: {
    dark: '/src/assets/images/auth_connectivity_art_1797667265345.jpg',
    light: '/src/assets/images/auth_connectivity_light_1797672865937.jpg',
  },
  assistantHeader: {
    dark: '/src/assets/images/assistant_header_dark_1797672866485.jpg',
    light: '/src/assets/images/assistant_header_light_1797672866361.jpg',
  },
};

export function resolveTheme(raw: unknown): ThemeMode {
  return raw === 'light' || raw === 'dark' ? raw : DEFAULT_THEME;
}

export function getOppositeTheme(theme: ThemeMode): ThemeMode {
  return theme === 'dark' ? 'light' : 'dark';
}

export function getThemeColorMeta(theme: ThemeMode): string {
  return theme === 'light' ? '#F7F5FA' : '#09080C';
}

export function getArtworkSrc(key: ArtworkKey, theme: ThemeMode): string {
  return THEME_ARTWORK[key][theme];
}

export function getThemeToggleLabel(theme: ThemeMode): string {
  return theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
}
