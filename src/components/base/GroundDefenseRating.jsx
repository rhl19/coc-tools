import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';
import GlassCard from '@components/common/GlassCard';

const GroundDefenseRating = ({ rating = 85 }) => {
  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle2">Ground Defense</Typography>
        <Typography variant="h6" sx={{ color: '#8d6e63', fontWeight: 'bold' }}>
          {rating}/100
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">Wall Integrity</Typography>
            <Typography variant="caption">High</Typography>
          </Box>
          <LinearProgress variant="determinate" value={90} sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#8d6e63' } }} />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">Splash Damage</Typography>
            <Typography variant="caption">Medium</Typography>
          </Box>
          <LinearProgress variant="determinate" value={60} sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#f44336' } }} />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">Point Defense</Typography>
            <Typography variant="caption">Strong</Typography>
          </Box>
          <LinearProgress variant="determinate" value={85} sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#4caf50' } }} />
        </Box>
      </Box>
    </GlassCard>
  );
};

export default GroundDefenseRating;
