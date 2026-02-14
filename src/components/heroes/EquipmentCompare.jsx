import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import EmptyState from '@components/common/EmptyState';

const EquipmentCompare = ({ equipment }) => {
  if (!equipment?.length) return <EmptyState title="No Equipment Data" message="Equipment info not available from API." />;

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Equipment Status</Typography>
      {equipment.slice(0, 8).map((item, i) => (
        <Box key={i} sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2">{item.name}</Typography>
            <Typography variant="caption" sx={{ color: '#c52695' }}>Lvl {item.level}/{item.maxLevel}</Typography>
          </Box>
          <LinearProgress variant="determinate" value={(item.level / item.maxLevel) * 100}
            sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#c52695' } }} />
        </Box>
      ))}
    </GlassCard>
  );
};

export default EquipmentCompare;
