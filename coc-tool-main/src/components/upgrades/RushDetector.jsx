import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import GlassCard from '@components/common/GlassCard';

const RushDetector = ({ player }) => {
  if (!player) return null;

  const categories = [
    { name: 'Heroes', items: player.heroes?.filter(h => h.village === 'home') || [] },
    { name: 'Troops', items: player.troops?.filter(t => t.village === 'home') || [] },
    { name: 'Spells', items: player.spells?.filter(s => s.village === 'home') || [] },
  ];

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Rush Analysis</Typography>
      <Grid container spacing={2}>
        {categories.map((cat, i) => {
          const total = cat.items.length;
          const maxed = cat.items.filter(x => x.level >= x.maxLevel).length;
          const percent = total > 0 ? Math.round((maxed / total) * 100) : 0;
          const status = percent >= 90 ? 'Maxed' : percent >= 50 ? 'Good' : percent >= 25 ? 'Behind' : 'Rushed';
          const color = percent >= 90 ? 'success.main' : percent >= 50 ? 'info.main' : percent >= 25 ? 'warning.main' : 'error.main';

          return (
            <Grid item xs={12} key={i}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="body2">{cat.name}</Typography>
                <Typography variant="caption" sx={{ color, fontWeight: 'bold' }}>{status} ({maxed}/{total})</Typography>
              </Box>
              <Box sx={{ height: 6, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                <Box sx={{ width: `${percent}%`, height: '100%', bgcolor: color, borderRadius: 3 }} />
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </GlassCard>
  );
};

export default RushDetector;
