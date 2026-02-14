import React from 'react';
import { Box, Typography } from '@mui/material';
import GlassCard from '@components/common/GlassCard';

const ActivityHeatmap = ({ history }) => {
  if (!history?.length) {
    return (
      <GlassCard>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>Activity Heatmap</Typography>
        <Typography variant="body2" color="text.secondary">
          Activity data will build up over time as you sync daily.
        </Typography>
      </GlassCard>
    );
  }

  // Build grid from real sync timestamps
  const now = new Date();
  const grid = Array(7).fill(null).map(() => Array(4).fill(0));

  history.forEach(snap => {
    const d = new Date(snap.date);
    const dayDiff = Math.floor((now - d) / 86400000);
    if (dayDiff < 7) {
      const hour = d.getHours();
      const slot = hour < 6 ? 3 : hour < 12 ? 0 : hour < 18 ? 1 : 2;
      grid[6 - dayDiff][slot] = Math.min(2, grid[6 - dayDiff][slot] + 1);
    }
  });

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const getColor = (l) => l === 0 ? 'rgba(255,255,255,0.05)' : l === 1 ? 'rgba(212,175,55,0.4)' : 'rgba(212,175,55,0.9)';

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Activity (Last 7 Days)</Typography>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', pr: 1 }}>
          {days.map((d, i) => <Typography key={i} variant="caption" color="text.disabled" sx={{ fontSize: '0.65rem' }}>{d}</Typography>)}
        </Box>
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {grid.map((row, di) => (
            <Box key={di} sx={{ display: 'flex', gap: 0.5, height: 12 }}>
              {row.map((l, si) => <Box key={si} sx={{ flex: 1, bgcolor: getColor(l), borderRadius: '2px' }} />)}
            </Box>
          ))}
        </Box>
      </Box>
    </GlassCard>
  );
};

export default ActivityHeatmap;
