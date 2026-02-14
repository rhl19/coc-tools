import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import EmptyState from '@components/common/EmptyState';
import HeroOverview from '@components/heroes/HeroOverview';
import PetSynergy from '@components/heroes/PetSynergy';
import EquipmentCompare from '@components/heroes/EquipmentCompare';
import UpgradeROI from '@components/heroes/UpgradeROI';
import HeroTimeline from '@components/heroes/HeroTimeline';

const HeroEquipmentScreen = () => {
  const { state } = useAppContext();
  const { player } = state;

  if (!player) return <EmptyState title="No Data" message="Connect your account to see hero info." />;

  const heroes = player.heroes?.filter(h => h.village === 'home') || [];
  const equipment = player.heroEquipment || [];

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 2 }}>Heroes & Gear</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><HeroOverview heroes={heroes} /></Grid>
        <Grid item xs={12}><UpgradeROI heroes={heroes} /></Grid>
        <Grid item xs={12} md={6}><EquipmentCompare equipment={equipment} /></Grid>
        <Grid item xs={12} md={6}><PetSynergy thLevel={player.townHallLevel} /></Grid>
        <Grid item xs={12}><HeroTimeline heroes={heroes} /></Grid>
      </Grid>
    </Box>
  );
};

export default HeroEquipmentScreen;
