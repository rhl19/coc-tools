import React from 'react';
import { Box, Grid, Alert } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import LoadingScreen from '@components/common/LoadingScreen';
import EmptyState from '@components/common/EmptyState';
import PlayerOverview from '@components/dashboard/PlayerOverview';
import TrophyGraph from '@components/dashboard/TrophyGraph';
import LeagueTracker from '@components/dashboard/LeagueTracker';
import WinRateChart from '@components/dashboard/WinRateChart';
import ActivityHeatmap from '@components/dashboard/ActivityHeatmap';
import ProgressionScore from '@components/dashboard/ProgressionScore';
import FloatingActionMenu from '@components/layout/FloatingActionMenu';
import RefreshIcon from '@mui/icons-material/Refresh';

const DashboardScreen = ({ navigateTo }) => {
  const { state, refreshData } = useAppContext();
  const { player, playerHistory, isLoading, error } = state;

  if (isLoading && !player) return <LoadingScreen message="Fetching Village Data..." />;
  if (!player && error) return <EmptyState title="Could not load data" message={error} actionLabel="Retry" onAction={refreshData} />;
  if (!player) return <EmptyState title="No Player Data" message="Add your player tag in Settings to get started." />;

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      {error && <Alert severity="warning" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2}>
        <Grid item xs={12}><PlayerOverview player={player} /></Grid>
        <Grid item xs={12} sm={6}>
          <LeagueTracker currentTrophies={player.trophies} league={player.league ? { name: player.league.name, icon: player.league.iconUrls?.medium } : null} />
        </Grid>
        <Grid item xs={12} sm={6}><ProgressionScore player={player} /></Grid>
        <Grid item xs={12}><TrophyGraph history={playerHistory} /></Grid>
        <Grid item xs={12} sm={6}><WinRateChart attacksWon={player.attackWins || 0} defensesWon={player.defenseWins || 0} /></Grid>
        <Grid item xs={12} sm={6}><ActivityHeatmap history={playerHistory} /></Grid>
      </Grid>
      <FloatingActionMenu actions={[{ label: 'Refresh', icon: <RefreshIcon />, onClick: refreshData }]} />
    </Box>
  );
};

export default DashboardScreen;
