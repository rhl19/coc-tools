import React from 'react';
import { Box, Typography } from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';
import GlassCard from '@components/common/GlassCard';
import { PET_DATA } from '@utils/clashData';

const PetSynergy = ({ thLevel }) => {
  const available = Object.entries(PET_DATA).filter(([, v]) => (thLevel || 16) >= v.unlock);

  if (!available.length) return null;

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Pet Pairings (TH{thLevel})</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {available.map(([name, info]) => (
          <Box key={name} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" color="primary.main">{name}</Typography>
              <LinkIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
              <Typography variant="body2">{info.bestWith}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </GlassCard>
  );
};

export default PetSynergy;
