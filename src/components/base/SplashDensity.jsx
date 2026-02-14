import React from 'react';
import { Box, Typography } from '@mui/material';
import GlassCard from '@components/common/GlassCard';

const SplashDensity = () => {
  // Mock Heatmap Data
  // 5x5 Grid representing base sectors
  const grid = [
    [0.2, 0.4, 0.5, 0.4, 0.2],
    [0.4, 0.8, 0.9, 0.8, 0.4],
    [0.5, 0.9, 1.0, 0.9, 0.5],
    [0.4, 0.8, 0.9, 0.8, 0.4],
    [0.2, 0.4, 0.5, 0.4, 0.2],
  ];

  const getColor = (value) => {
    // Red scale based on intensity
    const alpha = Math.max(0.1, value);
    return `rgba(244, 67, 54, ${alpha})`;
  };

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Splash Damage Heatmap</Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
        Core density analysis for Bat Spell / Hybrid viability.
      </Typography>

      <Box 
        sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(5, 1fr)', 
          gap: 0.5,
          aspectRatio: '1/1',
          width: '100%',
          maxWidth: 200,
          mx: 'auto'
        }}
      >
        {grid.flat().map((val, i) => (
          <Box 
            key={i}
            sx={{ 
              bgcolor: getColor(val),
              borderRadius: 1,
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box sx={{ width: 8, height: 8, bgcolor: 'rgba(244, 67, 54, 0.1)', borderRadius: '50%' }} /> Low
        </Typography>
        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box sx={{ width: 8, height: 8, bgcolor: 'rgba(244, 67, 54, 1)', borderRadius: '50%' }} /> High
        </Typography>
      </Box>
    </GlassCard>
  );
};

export default SplashDensity;
