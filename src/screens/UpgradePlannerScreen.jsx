import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import EmptyState from '@components/common/EmptyState';
import UpgradeList from '@components/upgrades/UpgradeList';
import UpgradePriorityCard from '@components/upgrades/UpgradePriorityCard';
import CostBreakdown from '@components/upgrades/CostBreakdown';
import RushDetector from '@components/upgrades/RushDetector';
import CompletionPredictor from '@components/upgrades/CompletionPredictor';
import { getNotMaxedItems } from '@utils/clashCalculators';

const UpgradePlannerScreen = () => {
  const { state } = useAppContext();
  const { player } = state;

  if (!player) return <EmptyState title="No Player Data" message="Add your player tag to see upgrade plans." />;

  const notMaxed = getNotMaxedItems(player);

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 2 }}>Smart Planner</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><UpgradePriorityCard player={player} /></Grid>
        <Grid item xs={12} md={7}><UpgradeList upgrades={notMaxed} /></Grid>
        <Grid item xs={12} md={5}>
          <Grid container spacing={2}>
            <Grid item xs={12}><CostBreakdown player={player} /></Grid>
            <Grid item xs={12}><RushDetector player={player} /></Grid>
            <Grid item xs={12}><CompletionPredictor player={player} /></Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UpgradePlannerScreen;
