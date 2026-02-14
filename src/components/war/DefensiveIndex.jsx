import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import ShieldIcon from '@mui/icons-material/Shield';
import GppBadIcon from '@mui/icons-material/GppBad';
import GlassCard from '@components/common/GlassCard';

const DefensiveIndex = () => {
  const weaknesses = [
    { type: 'Air Defense', severity: 'Critical', desc: 'AD Levels low for TH11' },
    { type: 'Sweepers', severity: 'Moderate', desc: 'Facing wrong direction' },
    { type: 'Traps', severity: 'Low', desc: 'Good coverage' }
  ];

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>
        Defensive Analysis
      </Typography>
      
      <Stack spacing={2}>
        {weaknesses.map((w, i) => (
          <Box 
            key={i} 
            sx={{ 
              display: 'flex', 
              alignItems: 'flex-start', 
              gap: 1.5,
              p: 1.5,
              borderRadius: 2,
              bgcolor: w.severity === 'Critical' ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255,255,255,0.03)',
              border: w.severity === 'Critical' ? '1px solid rgba(244, 67, 54, 0.3)' : 'none'
            }}
          >
            {w.severity === 'Critical' ? (
              <GppBadIcon color="error" fontSize="small" sx={{ mt: 0.3 }} />
            ) : (
              <ShieldIcon color="action" fontSize="small" sx={{ mt: 0.3 }} />
            )}
            
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {w.type}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {w.desc}
              </Typography>
            </Box>
            
            <Typography 
              variant="caption" 
              sx={{ 
                ml: 'auto', 
                color: w.severity === 'Critical' ? 'error.main' : 'text.disabled',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                fontSize: '0.65rem'
              }}
            >
              {w.severity}
            </Typography>
          </Box>
        ))}
      </Stack>
    </GlassCard>
  );
};

export default DefensiveIndex;
