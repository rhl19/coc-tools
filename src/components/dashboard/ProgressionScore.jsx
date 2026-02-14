import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import { calculateRushScore } from '@utils/clashCalculators';

const ProgressionScore = ({ player }) => {
  const score = calculateRushScore(player);
  
  // Color based on score
  let color = 'error.main'; // Rushed
  let status = 'Rushed';
  
  if (score > 80) { color = 'success.main'; status = 'Maxed'; }
  else if (score > 50) { color = 'warning.main'; status = 'Balanced'; }

  return (
    <GlassCard sx={{ height: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="subtitle2">Base Rating</Typography>
          <Typography variant="h4" sx={{ color: color, fontWeight: 'bold', mt: 1 }}>
            {score}
            <Typography component="span" variant="h6" color="text.secondary">/100</Typography>
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
            Status: <span style={{ color: '#fff' }}>{status}</span>
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
          <CircularProgress 
            variant="determinate" 
            value={100} 
            sx={{ color: 'rgba(255,255,255,0.05)', position: 'absolute' }} 
            size={60} 
            thickness={4} 
          />
          <CircularProgress 
            variant="determinate" 
            value={score} 
            sx={{ color: color }} 
            size={60} 
            thickness={4} 
          />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: 'absolute',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Shield Icon or Similar */}
            <Typography variant="caption" component="div" sx={{ fontSize: '1.2rem' }}>
              🛡️
            </Typography>
          </Box>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default ProgressionScore;
