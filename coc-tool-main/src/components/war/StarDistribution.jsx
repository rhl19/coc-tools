import React from 'react';
import { Box, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import GlassCard from '@components/common/GlassCard';
import EmptyState from '@components/common/EmptyState';

const StarDistribution = ({ player }) => {
  if (!player) return null;

  // Use warStars and attackWins from API to create a ratio
  const total = player.attackWins || 1;
  const warStars = player.warStars || 0;
  const avgStars = total > 0 ? (warStars / total).toFixed(1) : 0;

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>War Performance</Typography>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#d4af37' }}>{warStars}</Typography>
        <Typography variant="caption" color="text.secondary">Total War Stars</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mt: 1 }}>
        {[1, 2, 3].map(s => (
          <StarIcon key={s} sx={{ color: s <= Math.round(avgStars) ? '#d4af37' : 'rgba(255,255,255,0.1)', fontSize: 28 }} />
        ))}
      </Box>
      <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mt: 1 }}>
        Avg {avgStars} stars per war attack
      </Typography>
    </GlassCard>
  );
};

export default StarDistribution;
