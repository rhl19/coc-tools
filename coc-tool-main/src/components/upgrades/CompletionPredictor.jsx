import React from 'react';
import { Box, Typography } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import GlassCard from '@components/common/GlassCard';
import { getNotMaxedItems } from '@utils/clashCalculators';

const CompletionPredictor = ({ player }) => {
  if (!player) return null;

  const notMaxed = getNotMaxedItems(player);
  const totalUpgrades = notMaxed.heroes.reduce((a, h) => a + h.remaining, 0)
    + notMaxed.troops.reduce((a, t) => a + t.remaining, 0)
    + notMaxed.spells.reduce((a, s) => a + s.remaining, 0);

  // Average 5 days per upgrade, 5 builders
  const estDays = Math.ceil((totalUpgrades * 5) / 5);
  const predictedDate = new Date();
  predictedDate.setDate(predictedDate.getDate() + estDays);

  return (
    <GlassCard sx={{ border: '1px solid rgba(33,150,243,0.3)' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ bgcolor: 'rgba(33,150,243,0.2)', p: 1.5, borderRadius: '50%', color: '#2196f3' }}>
          <CalendarMonthIcon />
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">Est. Max Date</Typography>
          <Typography variant="h6" fontWeight="bold">
            {predictedDate.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
          </Typography>
          <Typography variant="caption" color="primary.main">~{totalUpgrades} upgrades remaining ({estDays} days)</Typography>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default CompletionPredictor;
