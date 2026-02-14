import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

const ProgressBar = ({ label, value, max = 100, color = 'primary', showValue = true }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <Box sx={{ width: '100%', mb: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        {label && (
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {label}
          </Typography>
        )}
        {showValue && (
          <Typography variant="body2" color="text.secondary">
            {value} / {max}
          </Typography>
        )}
      </Box>
      <LinearProgress 
        variant="determinate" 
        value={percentage} 
        color={color}
        sx={{ 
          height: 8, 
          borderRadius: 4,
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.5)'
        }} 
      />
    </Box>
  );
};

export default ProgressBar;
