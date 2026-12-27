
import '@/global.css';
import { Platform } from 'react-native';

export const Colors = {
  light: {
    background: '#FFF9F6',
    surface: '#FFFFFF',
    surfaceSecondary: '#FDF1EB',

    primary: '#4B0F14',
    onPrimary: '#FFFFFF',

    secondary: '#A65B61',
    onSecondary: '#FFFFFF',

    roseSurface: '#F7E1D7',
    onRoseSurface: '#4B0F14',

    border: '#EADBD6',
    text: '#292426',
    textSecondary: '#74696B',

    success: '#2E6B4F',
    onSuccess: '#FFFFFF',
    successSurface: '#E9F4EE',

    warning: '#9A5B13',
    onWarning: '#FFFFFF',
    warningSurface: '#FDF2E4',

    error: '#B4232C',
    onError: '#FFFFFF',
    errorSurface: '#FCEAEB',

    cameraFrame: '#1A0D11',

    // Compatibility aliases for existing Expo starter components
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#FDF1EB',
  },

  dark: {
    background: '#211116',
    surface: '#301820',
    surfaceSecondary: '#3B2029',

    primary: '#8B252B',
    onPrimary: '#FFFFFF',

    secondary: '#C58B8B',
    onSecondary: '#211116',

    roseSurface: '#4A1623',
    onRoseSurface: '#F7E1D7',

    border: '#54323C',
    text: '#FAF3F0',
    textSecondary: '#C8B6B9',

    success: '#2E6B4F',
    onSuccess: '#FFFFFF',
    successSurface: '#E9F4EE',

    warning: '#9A5B13',
    onWarning: '#FFFFFF',
    warningSurface: '#FDF2E4',

    error: '#B4232C',
    onError: '#FFFFFF',
    errorSurface: '#FCEAEB',

    cameraFrame: '#1A0D11',

    // Compatibility aliases for existing Expo starter components
    backgroundElement: '#301820',
    backgroundSelected: '#3B2029',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = {
  sans: 'Fustat',
  mono: Platform.select({
    ios: 'ui-monospace',
    android: 'monospace',
    default: 'monospace',
  }) ?? 'monospace',
} as const;

export const Typography = {
  displayLarge: {
    fontSize: 36,
    fontWeight: '700' as const,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  displayLargeMobile: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  headlineLarge: {
    fontSize: 34,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.3,
  },
  headlineLargeMobile: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 30,
    letterSpacing: -0.25,
  },
  headlineMedium: {
    fontSize: 20,
    fontWeight: '700' as const,
    lineHeight: 26,
    letterSpacing: -0.15,
  },
  titleLarge: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  titleMedium: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: 0,
  },
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 21,
    letterSpacing: 0,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
    letterSpacing: 0,
  },
  labelLarge: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 0.15,
  },
  labelSmall: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 14,
    letterSpacing: 0.2,
  },
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 20,
  six: 24,
  seven: 32,
} as const;

export const Radius = {
  small: 6,
  default: 12,
  medium: 16,
  large: 20,
  extraLarge: 28,
  full: 9999,
} as const;

export const Motion = {
  stateChange: 120,
  surfaceEnter: 240,
  surfaceExit: 160,
} as const;

export const PageMargin = 20;

export const BottomTabInset = Platform.select({
  ios: 50,
  android: 80,
}) ?? 0;

export const MaxContentWidth = 800;
