import React from 'react';
import { Box, Typography, Avatar, Grid } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import EmptyState from '@components/common/EmptyState';

const HeroOverview = ({ heroes }) => {
  if (!heroes?.length) return <EmptyState title="No Heroes" message="Hero data will appear when available." />;

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Hero Roster</Typography>
      <Grid container spacing={2}>
        {heroes.map((hero, i) => (
          <Grid item xs={6} key={i}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: 1.5, border: '1px solid rgba(255,255,255,0.05)' }}>
              <Avatar sx={{ bgcolor: hero.level >= hero.maxLevel ? 'rgba(212,175,55,0.3)' : 'rgba(197,38,149,0.2)', color: hero.level >= hero.maxLevel ? '#d4af37' : '#c52695', width: 40, height: 40, fontWeight: 'bold', fontSize: '0.9rem' }}>
                {hero.level}
              </Avatar>
              <Box>
                <Typography variant="body2" fontWeight="bold">{hero.name.replace('Barbarian ', 'B.').replace('Archer ', 'A.').replace('Grand ', 'G.').replace('Royal ', 'R.')}</Typography>
                <Typography variant="caption" color="text.secondary">Max: {hero.maxLevel}</Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </GlassCard>
  );
};

export default HeroOverview;
