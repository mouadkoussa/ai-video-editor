import { createContext, useContext, ReactNode } from 'react';

export type ThemeId = 'brand-long' | 'brand-short' | 'modern-light' | 'midnight' | 'solar-pop';

export interface VisualTheme {
  id: ThemeId;
  // Surfaces
  page: string;
  surface: string;
  field: string;
  // Text
  text: string;
  muted: string;
  inverted: string;
  // Accent
  accent: string;
  accentHighlight: string;
  accentRgb: string;
  // Borders
  border: string;
  borderDark: string;
  // Shadows
  shadowRgb: string;
  // Fonts
  font: string;
  fontMono: string;
  fontDisplay: string;
}

const fontStack = '"Inter Variable", "Inter", -apple-system, BlinkMacSystemFont, sans-serif';
const monoStack = '"JetBrains Mono Variable", "JetBrains Mono", monospace';
const displayStack = '"Geist Variable", "Geist", sans-serif';

export const VISUAL_THEMES: Record<ThemeId, VisualTheme> = {
  'brand-long': {
    id: 'brand-long',
    page: '#EDF4EF',
    surface: '#FFFFFF',
    field: '#17251E',
    text: '#111827',
    muted: '#6B7280',
    inverted: '#FFFFFF',
    accent: '#16A34A',
    accentHighlight: '#86EFAC',
    accentRgb: '22,163,74',
    border: '#D1D5DB',
    borderDark: '#17251E',
    shadowRgb: '23,37,30',
    font: fontStack,
    fontMono: monoStack,
    fontDisplay: displayStack,
  },
  'brand-short': {
    id: 'brand-short',
    page: '#17251E',
    surface: '#1F2937',
    field: '#111827',
    text: '#FFFFFF',
    muted: '#9CA3AF',
    inverted: '#111827',
    accent: '#16A34A',
    accentHighlight: '#86EFAC',
    accentRgb: '22,163,74',
    border: '#374151',
    borderDark: '#000000',
    shadowRgb: '0,0,0',
    font: fontStack,
    fontMono: monoStack,
    fontDisplay: displayStack,
  },
  'modern-light': {
    id: 'modern-light',
    page: '#f4f7fb',
    surface: '#ffffff',
    field: '#edf2f8',
    text: '#142238',
    muted: '#5c6b82',
    inverted: '#142238',
    accent: '#2563eb',
    accentHighlight: '#93c5fd',
    accentRgb: '37,99,235',
    border: '#d8e2ef',
    borderDark: '#142238',
    shadowRgb: '20,34,56',
    font: fontStack,
    fontMono: monoStack,
    fontDisplay: displayStack,
  },
  'midnight': {
    id: 'midnight',
    page: '#090f1a',
    surface: '#111c2c',
    field: '#162438',
    text: '#f0f5ff',
    muted: '#9babbe',
    inverted: '#090f1a',
    accent: '#61d9ef',
    accentHighlight: '#a5f3fc',
    accentRgb: '97,217,239',
    border: '#293b52',
    borderDark: '#090f1a',
    shadowRgb: '0,0,0',
    font: fontStack,
    fontMono: monoStack,
    fontDisplay: displayStack,
  },
  'solar-pop': {
    id: 'solar-pop',
    page: '#f9faf6',
    surface: '#ffffff',
    field: '#f0f3e7',
    text: '#26342b',
    muted: '#637067',
    inverted: '#26342b',
    accent: '#527434',
    accentHighlight: '#bef264',
    accentRgb: '82,116,52',
    border: '#dde4d5',
    borderDark: '#26342b',
    shadowRgb: '38,52,43',
    font: fontStack,
    fontMono: monoStack,
    fontDisplay: displayStack,
  },
};

const ThemeContext = createContext<VisualTheme>(VISUAL_THEMES['brand-long']);

export const VisualThemeProvider: React.FC<{
  theme?: ThemeId;
  children: ReactNode;
}> = ({ theme = 'brand-long', children }) => (
  <ThemeContext.Provider value={VISUAL_THEMES[theme]}>
    {children}
  </ThemeContext.Provider>
);

export const useVisualTheme = () => useContext(ThemeContext);

export const rgba = (color: string, alpha: number) =>
  `color-mix(in srgb, ${color} ${Math.max(0, Math.min(1, alpha)) * 100}%, transparent)`;
