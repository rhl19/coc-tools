import React from 'react';
import { Box, Typography } from '@mui/material';
import ScaleIcon from '@mui/icons-material/Scale';
import GlassCard from '@components/common/GlassCard';
import { estimateWarWeight } from '@utils/clashCalculators';

const WarWeightCalc = ({ player }) => {
  const weight = player ? estimateWarWeight(player) : 0;
  const maxWeight = 160000;

  return (
    <GlassCard sx={{ background: 'linear-gradient(135deg, rgba(255,87,34,0.1) 0%, rgba(0,0,0,0) 100%)' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <ScaleIcon color="warning" />
        <Typography variant="subtitle2">Estimated War Weight</Typography>
      </Box>
      <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#ff5722', mb: 1 }}>
        {Math.round(weight / 1000)}k
      </Typography>
      <Box sx={{ width: '100%', height: 10, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 5, mb: 1 }}>
        <Box sx={{ width: `${Math.min(100, (weight / maxWeight) * 100)}%`, height: '100%', bgcolor: '#ff5722', borderRadius: 5 }} />
      </Box>
      <Typography variant="caption" color="text.secondary">
        Based on TH{player?.townHallLevel || '?'}, heroes, and troop levels
      </Typography>
    </GlassCard>
  );
};

export default WarWeightCalc;
