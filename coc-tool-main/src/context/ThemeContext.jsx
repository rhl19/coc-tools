import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material/styles';
import CssBaselineComponent from '@mui/material/CssBaseline';
import { getTheme } from '@theme/theme';
import { CACHE_KEYS } from '@utils/constants';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState('dark');

  // Load saved theme preference
  useEffect(() => {
    const savedMode = localStorage.getItem(CACHE_KEYS.THEME_MODE);
    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  const toggleTheme = () => {
    setMode((prevMode) => {
      const newMode = prevMode === 'dark' ? 'light' : 'dark';
      localStorage.setItem(CACHE_KEYS.THEME_MODE, newMode);
      return newMode;
    });
  };

  // Memoize theme object
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaselineComponent />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => useContext(ThemeContext);
