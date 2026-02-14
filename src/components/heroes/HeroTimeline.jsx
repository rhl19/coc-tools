import React from 'react';
import { Box, Typography } from '@mui/material';
import GlassCard from '@components/common/GlassCard';

const HeroTimeline = () => {
  // Mock timeline
  const months = ['Month 1', 'Month 2', 'Month 3', 'Month 4'];
  const levels = [50, 55, 60, 65];

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Max Hero Projection</Typography>
      
      <Box sx={{ position: 'relative', pt: 2, pb: 2 }}>
        <Box sx={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 2, bgcolor: 'rgba(255,255,255,0.1)' }} />
        
        {months.map((m, i) => (
          <Box key={i} sx={{ display: 'flex', mb: 2, position: 'relative' }}>
            <Box 
              sx={{ 
                width: 12, 
                height: 12, 
                bgcolor: '#d4af37', 
                borderRadius: '50%', 
                border: '2px solid #000',
                position: 'absolute',
                left: 15,
                top: 4
              }} 
            />
            <Box sx={{ ml: 6 }}>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{m}</Typography>
              <Typography variant="caption" color="text.secondary">All Heroes Lvl {levels[i]}+</Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </GlassCard>
  );
};

export default HeroTimeline;
