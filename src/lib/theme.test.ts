import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THEME,
  THEME_ARTWORK,
  getArtworkSrc,
  getOppositeTheme,
  getThemeColorMeta,
  getThemeToggleLabel,
  resolveTheme,
} from './theme';

test('resolveTheme defaults to dark for invalid or missing values', () => {
  assert.equal(resolveTheme(null), DEFAULT_THEME);
  assert.equal(resolveTheme(undefined), 'dark');
  assert.equal(resolveTheme(''), 'dark');
  assert.equal(resolveTheme('sepia'), 'dark');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('light'), 'light');
});

test('getOppositeTheme toggles cleanly between dark and light', () => {
  assert.equal(getOppositeTheme('dark'), 'light');
  assert.equal(getOppositeTheme('light'), 'dark');
});

test('getThemeColorMeta and toggle labels match active theme', () => {
  assert.equal(getThemeColorMeta('dark'), '#09080C');
  assert.equal(getThemeColorMeta('light'), '#F7F5FA');
  assert.equal(getThemeToggleLabel('dark'), 'Switch to light mode');
  assert.equal(getThemeToggleLabel('light'), 'Switch to dark mode');
});

test('THEME_ARTWORK maps distinct dark and light local image assets for every slot', () => {
  for (const key of Object.keys(THEME_ARTWORK) as Array<keyof typeof THEME_ARTWORK>) {
    const darkSrc = getArtworkSrc(key, 'dark');
    const lightSrc = getArtworkSrc(key, 'light');
    assert.ok(darkSrc.startsWith('/src/assets/images/'));
    assert.ok(lightSrc.startsWith('/src/assets/images/'));
    assert.notEqual(darkSrc, lightSrc);
  }
});
