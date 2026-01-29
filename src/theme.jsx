import React, { createContext, useContext, useMemo, useState } from 'react';
import { createTheme } from '@mui/material/styles';

const ColorModeContext = createContext(null);

export const ColorModeProvider = ({ children }) => {
  const [mode, setMode] = useState(
    () => window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  );

  const toggleColorMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: '#1976d2'
          },
          secondary: {
            main: '#9c27b0'
          },
          background: {
            default: mode === 'light' ? '#f5f5f5' : '#121212',
            paper: mode === 'light' ? '#ffffff' : '#1e1e1e'
          }
        },
        shape: {
          borderRadius: 12
        },
        components: {
          MuiCard: {
            styleOverrides: {
              root: {
                boxShadow:
                  '0 10px 25px rgba(0,0,0,0.08), 0 4px 10px rgba(0,0,0,0.06)'
              }
            }
          }
        }
      }),
    [mode]
  );

  const value = useMemo(() => ({ mode, toggleColorMode, theme }), [mode, theme]);

  return (
    <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>
  );
};

export const useColorModeTheme = () => {
  const ctx = useContext(ColorModeContext);
  if (!ctx) {
    throw new Error('useColorModeTheme must be used within ColorModeProvider');
  }
  return ctx;
};

