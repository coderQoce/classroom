export const colors = {
  primary: '#1565C0',
  primaryDark: '#0D47A1',
  primarySoft: '#4F83CC',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  text: '#0B1220',
  textMuted: '#5B6475',
  border: '#E6EAF2',
  shadow: '#0B1220',
  success: '#1B9A59',
  warning: '#F59E0B',
  danger: '#E11D48',
  info: '#2563EB',
  tabInactive: '#8A94A6',
  chatOtherBubble: '#EEF2F7',
};

export const gradients = {
  primary: ['#1565C0', '#1E88E5'] as const,
  primarySoft: ['#E3F2FD', '#FFFFFF'] as const,
  analytics: ['#0D47A1', '#1565C0', '#1E88E5'] as const,
};

const lightColors = {
  primary: '#1565C0',
  primaryDark: '#0D47A1',
  primarySoft: '#4F83CC',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  text: '#0B1220',
  textMuted: '#5B6475',
  border: '#E6EAF2',
  shadow: '#0B1220',
  success: '#1B9A59',
  warning: '#F59E0B',
  danger: '#E11D48',
  info: '#2563EB',
  tabInactive: '#8A94A6',
  chatOtherBubble: '#EEF2F7',
} as const;

const darkColors = {
  primary: '#60A5FA',
  primaryDark: '#3B82F6',
  primarySoft: '#1D4ED8',
  background: '#0B1220',
  surface: '#0F172A',
  text: '#F8FAFC',
  textMuted: '#A7B0C0',
  border: '#1F2A3D',
  shadow: '#000000',
  success: '#22C55E',
  warning: '#FBBF24',
  danger: '#FB7185',
  info: '#60A5FA',
  tabInactive: '#94A3B8',
  chatOtherBubble: '#111827',
} as const;

export type ThemeMode = 'light' | 'dark';

export function applyTheme(mode: ThemeMode) {
  const next = mode === 'dark' ? darkColors : lightColors;
  Object.assign(colors, next);

  if (mode === 'dark') {
    (gradients as any).primary = ['#3B82F6', '#60A5FA'] as const;
    (gradients as any).primarySoft = ['#0F172A', '#0B1220'] as const;
    (gradients as any).analytics = ['#0B1220', '#0F172A', '#111827'] as const;
  } else {
    (gradients as any).primary = ['#1565C0', '#1E88E5'] as const;
    (gradients as any).primarySoft = ['#E3F2FD', '#FFFFFF'] as const;
    (gradients as any).analytics = ['#0D47A1', '#1565C0', '#1E88E5'] as const;
  }
}
