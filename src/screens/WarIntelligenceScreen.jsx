import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import EmptyState from '@components/common/EmptyState';
import WarReadiness from '@components/war/WarReadiness';
import OffensiveIndex from '@components/war/OffensiveIndex';
import DefensiveIndex from '@components/war/DefensiveIndex';
import HeroStrength from '@components/war/HeroStrength';
import StarDistribution from '@components/war/StarDistribution';
import AttackRecommendation from '@components/war/AttackRecommendation';

const WarIntelligenceScreen = () => {
  const { state } = useAppContext();
  const { player, war, warLog } = state;

  if (!player) return <EmptyState title="No Player Data" message="Connect your account to see war intelligence." />;

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 2 }}>War Intelligence</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><WarReadiness player={player} /></Grid>
        <Grid item xs={12} sm={6}><OffensiveIndex player={player} /></Grid>
        <Grid item xs={12} sm={6}><DefensiveIndex player={player} /></Grid>
        <Grid item xs={12}><AttackRecommendation player={player} /></Grid>
        <Grid item xs={12} sm={6}><HeroStrength heroes={player.heroes?.filter(h => h.village === 'home')} /></Grid>
        <Grid item xs={12} sm={6}><StarDistribution player={player} warLog={warLog} /></Grid>
      </Grid>
    </Box>
  );
};

export default WarIntelligenceScreen;
