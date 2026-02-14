import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import AnimatedCounter from '@components/common/AnimatedCounter';
import { calculateWarReadiness } from '@utils/clashCalculators';

const WarReadiness = ({ player }) => {
  const scores = calculateWarReadiness(player);
  const getColor = (s) => s >= 80 ? 'success.main' : s >= 60 ? 'warning.main' : 'error.main';

  return (
    <GlassCard>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ letterSpacing: 1.5 }}>WAR READINESS</Typography>
        <Typography variant="h2" sx={{ fontWeight: 900, color: getColor(scores.total), mt: 1 }}>
          <AnimatedCounter value={scores.total} />%
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {[{ label: 'Offense', val: scores.offense }, { label: 'Defense', val: scores.defense }, { label: 'Heroes', val: scores.heroes }].map((s, i) => (
          <Grid item xs={4} key={i}>
            <Box sx={{ textAlign: 'center', ...(i === 1 ? { borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)' } : {}) }}>
              <Typography variant="caption" color="text.disabled">{s.label}</Typography>
              <Typography variant="h6" sx={{ color: getColor(s.val) }}>{s.val}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </GlassCard>
  );
};

export default WarReadiness;
