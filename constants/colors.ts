/**
 * Color constants based on design system CSS variables
 * Converted from HSL to hex values
 */

export const colors = {
  // Primary colors
  primary: '#1B4494', // hsl(217, 71%, 28%)
  primaryForeground: '#FAF9F5', // hsl(45, 33%, 97%)
  
  // Secondary colors
  secondary: '#4A9FE8', // hsl(210, 60%, 55%)
  secondaryForeground: '#FFFFFF', // hsl(0, 0%, 100%)
  
  // Accent colors
  accent: '#FFD700', // hsl(48, 100%, 55%) - yellow
  accentForeground: '#1B4494', // hsl(217, 71%, 28%)
  
  // Background colors
  background: '#F5F3E8', // hsl(45, 33%, 94%) - cream
  card: '#FAF9F5', // hsl(45, 33%, 97%) - cream light
  
  // Foreground colors
  foreground: '#1B4494', // hsl(217, 71%, 28%)
  muted: '#E5E0D3', // hsl(45, 20%, 88%)
  mutedForeground: '#6B7A9A', // hsl(217, 40%, 50%)
  
  // Border colors
  border: '#DED8CA', // hsl(45, 20%, 85%)
  input: '#DED8CA', // hsl(45, 20%, 85%)
  
  // Destructive colors
  destructive: '#E63946', // hsl(0, 70%, 55%)
  destructiveForeground: '#FFFFFF',
  
  // Wave colors
  waveLight: '#A8C5E0', // hsl(210, 45%, 75%)
  waveDark: '#1B4494', // hsl(217, 71%, 28%)
  
  // Additional colors
  cream: '#F5F3E8', // hsl(45, 33%, 94%)
  creamLight: '#FAF9F5', // hsl(45, 33%, 97%)
  
  // White and black
  white: '#FFFFFF',
  black: '#000000',
  
  // Text colors
  textPrimary: '#1B4494',
  textSecondary: '#666666',
  textMuted: '#999999',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FFD700',
  error: '#E63946',
  info: '#4A9FE8',
} as const;

