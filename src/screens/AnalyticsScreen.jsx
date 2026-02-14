import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import MaxOutCalc from '@components/calculators/MaxOutCalc';
import WarWeightCalc from '@components/calculators/WarWeightCalc';
import UpgradeCostCalc from '@components/calculators/UpgradeCostCalc';
import HeroMaxCalc from '@components/calculators/HeroMaxCalc';

const AnalyticsScreen = () => {
  const { state } = useAppContext();
  const { player } = state;

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 2 }}>Advanced Stats</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><MaxOutCalc player={player} /></Grid>
        <Grid item xs={12}><WarWeightCalc player={player} /></Grid>
        <Grid item xs={12} md={6}><UpgradeCostCalc /></Grid>
        <Grid item xs={12} md={6}><HeroMaxCalc player={player} /></Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsScreen;
