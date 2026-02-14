import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import GlassCard from '@components/common/GlassCard';

const MemberRanking = ({ members, playerTag }) => {
  if (!members?.length || !playerTag) return null;

  const sorted = [...members].sort((a, b) => b.trophies - a.trophies);
  const rank = sorted.findIndex(m => m.tag === playerTag) + 1;

  if (rank === 0) return null;

  return (
    <GlassCard sx={{ background: 'linear-gradient(135deg, rgba(33,150,243,0.1) 0%, rgba(0,0,0,0) 100%)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="subtitle2" color="primary.main">Your Clan Rank</Typography>
        <MilitaryTechIcon color="primary" />
      </Box>
      <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>#{rank}</Typography>
      <Typography variant="body2" color="text.secondary">Out of {members.length} members</Typography>
      <Chip label={`Top ${Math.round((rank / members.length) * 100)}%`} size="small" color="primary" sx={{ mt: 1 }} />
    </GlassCard>
  );
};

export default MemberRanking;
