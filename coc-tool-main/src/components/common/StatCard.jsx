import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

const StatCard = ({ title, value, icon, subValue, trend, color = 'primary.main' }) => {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
      }}
    >
      {/* Background Icon Watermark */}
      <Box
        sx={{
          position: 'absolute',
          right: -10,
          bottom: -10,
          opacity: 0.1,
          color: color,
          transform: 'scale(2.5)',
          pointerEvents: 'none'
        }}
      >
        {icon}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 1 }}>
          {title}
        </Typography>
        <Box sx={{ color: color, opacity: 0.8 }}>
          {icon}
        </Box>
      </Box>

      <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', mb: 0.5, className: 'font-tech' }}>
        {value}
      </Typography>

      {subValue && (
        <Typography variant="body2" sx={{ color: trend === 'up' ? 'success.main' : trend === 'down' ? 'error.main' : 'text.disabled', display: 'flex', alignItems: 'center', gap: 0.5 }}>
           {trend === 'up' ? '▲' : trend === 'down' ? '▼' : ''} {subValue}
        </Typography>
      )}
    </Paper>
  );
};

export default StatCard;
