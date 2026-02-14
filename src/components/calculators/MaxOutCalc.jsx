import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import { getMaxProgress } from '@utils/clashCalculators';

const MaxOutCalc = ({ player }) => {
  const progress = player ? getMaxProgress(player) : { total: 0, maxed: 0, percent: 0 };

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Max Out Progress</Typography>
      <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center', mb: 2 }}>
        <CircularProgress variant="determinate" value={100} size={120} thickness={4} sx={{ color: 'rgba(255,255,255,0.05)', position: 'absolute' }} />
        <CircularProgress variant="determinate" value={progress.percent} size={120} thickness={4} sx={{ color: '#4caf50' }} />
        <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h4" fontWeight="bold">{progress.percent}%</Typography>
          <Typography variant="caption" color="text.secondary">Complete</Typography>
        </Box>
      </Box>
      <Typography variant="body2" align="center" color="text.secondary">
        {progress.maxed} / {progress.total} items maxed
      </Typography>
    </GlassCard>
  );
};

export default MaxOutCalc;
