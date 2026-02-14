import React from 'react';
import { Box, Typography, Switch, FormControlLabel } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import GlassCard from '@components/common/GlassCard';
import { useThemeContext } from '@context/ThemeContext';

const ThemeToggle = () => {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {mode === 'dark' ? <DarkModeIcon color="primary" /> : <LightModeIcon color="warning" />}
          <Box>
            <Typography variant="subtitle1">App Theme</Typography>
            <Typography variant="caption" color="text.secondary">
              {mode === 'dark' ? 'Dark Mode (Clash Night)' : 'Light Mode (Clash Day)'}
            </Typography>
          </Box>
        </Box>
        <Switch 
          checked={mode === 'dark'} 
          onChange={toggleTheme} 
          color="primary" 
        />
      </Box>
    </GlassCard>
  );
};

export default ThemeToggle;
