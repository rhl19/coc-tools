import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import GlassCard from '@components/common/GlassCard';

const TrapCoverage = () => {
  const traps = [
    { name: 'Giant Bombs', status: 'Good', color: 'success' },
    { name: 'Spring Traps', status: 'Weak', color: 'warning' },
    { name: 'Seeking Air Mines', status: 'Critical', color: 'error' },
    { name: 'Tornado Trap', status: 'Good', color: 'success' },
  ];

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Trap Placement</Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {traps.map((trap, i) => (
          <Box 
            key={i} 
            sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              p: 1,
              borderRadius: 2,
              bgcolor: 'rgba(255,255,255,0.03)'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {trap.status === 'Critical' ? (
                <WarningAmberIcon color="error" fontSize="small" />
              ) : (
                <CheckCircleOutlineIcon color={trap.color} fontSize="small" />
              )}
              <Typography variant="body2">{trap.name}</Typography>
            </Box>
            
            <Chip 
              label={trap.status} 
              size="small" 
              color={trap.color} 
              variant="outlined"
              sx={{ height: 20, fontSize: '0.65rem' }}
            />
          </Box>
        ))}
      </Box>
    </GlassCard>
  );
};

export default TrapCoverage;
