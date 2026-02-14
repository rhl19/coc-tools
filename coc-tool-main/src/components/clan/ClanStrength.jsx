import React from 'react';
import { Box, Typography } from '@mui/material';
import GlassCard from '@components/common/GlassCard';

const ClanStrength = ({ clan, members }) => {
  if (!clan) return null;

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Clan Overview</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, textAlign: 'center' }}>
        <Box>
          <Typography variant="caption" color="text.disabled">Level</Typography>
          <Typography variant="h5" fontWeight="bold" color="primary.main">{clan.clanLevel}</Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.disabled">Points</Typography>
          <Typography variant="h5" fontWeight="bold">{clan.clanPoints?.toLocaleString()}</Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.disabled">Members</Typography>
          <Typography variant="h5" fontWeight="bold">{members?.length || 0}/50</Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, textAlign: 'center', mt: 2 }}>
        <Box>
          <Typography variant="caption" color="text.disabled">War Wins</Typography>
          <Typography variant="body1" fontWeight="bold" color="success.main">{clan.warWins || 0}</Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.disabled">War Ties</Typography>
          <Typography variant="body1" fontWeight="bold">{clan.warTies || 0}</Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.disabled">War Losses</Typography>
          <Typography variant="body1" fontWeight="bold" color="error.main">{clan.warLosses || 0}</Typography>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default ClanStrength;
