import { createTheme } from '@mui/material/styles';

// в тёмной теме основной синий светлее, иначе он плохо читается на тёмном фоне
const palettes = {
  light: {
    primary: { main: '#0057b8' },
    secondary: { main: '#e07a1f' },
    success: { main: '#15803d' },
    warning: { main: '#d97706' },
    error: { main: '#b91c1c' }
  },
  dark: {
    primary: { main: '#6aa8ff' },
    secondary: { main: '#f5a25d' },
    success: { main: '#4ade80' },
    warning: { main: '#fbbf24' },
    error: { main: '#f87171' },
    background: { default: '#0f172a', paper: '#16213a' }
  }
};

export function getMuiTheme(mode) {
  return createTheme({
    palette: {
      mode,
      ...palettes[mode]
    },
    shape: {
      borderRadius: 8
    },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
    }
  });
}
