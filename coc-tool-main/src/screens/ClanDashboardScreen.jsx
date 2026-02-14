import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import EmptyState from '@components/common/EmptyState';
import ClanStrength from '@components/clan/ClanStrength';
import DonationLeaderboard from '@components/clan/DonationLeaderboard';
import WarParticipation from '@components/clan/WarParticipation';
import InactiveDetector from '@components/clan/InactiveDetector';
import MemberRanking from '@components/clan/MemberRanking';

const ClanDashboardScreen = () => {
  const { state } = useAppContext();
  const { clan, player, war, warLog } = state;

  if (!clan) return <EmptyState title="No Clan Data" message="Join a clan and connect via API to see analytics." />;

  const members = clan.memberList || [];

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 0.5 }}>{clan.name}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Level {clan.clanLevel} • {members.length} Members</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><ClanStrength clan={clan} members={members} /></Grid>
        <Grid item xs={12} sm={6}><MemberRanking members={members} playerTag={player?.tag} /></Grid>
        <Grid item xs={12} sm={6}><WarParticipation clan={clan} warLog={warLog} /></Grid>
        <Grid item xs={12} md={6}><DonationLeaderboard members={members} /></Grid>
        <Grid item xs={12} md={6}><InactiveDetector members={members} /></Grid>
      </Grid>
    </Box>
  );
};

export default ClanDashboardScreen;
