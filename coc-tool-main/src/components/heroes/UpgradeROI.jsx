import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GlassCard from '@components/common/GlassCard';

const UpgradeROI = () => {
  return (
    <GlassCard sx={{ border: '1px solid rgba(76, 175, 80, 0.3)', background: 'linear-gradient(180deg, rgba(76, 175, 80, 0.05) 0%, rgba(0,0,0,0) 100%)' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <TrendingUpIcon color="success" />
        <Typography variant="subtitle2" sx={{ color: 'success.main', fontWeight: 'bold' }}>
          Highest ROI Upgrade
        </Typography>
      </Box>

      <Typography variant="h6" gutterBottom>
        Giant Gauntlet → Lvl 19
      </Typography>

      <Typography variant="body2" color="text.secondary" paragraph>
        Increases damage reduction by 5% and splash radius. Provides massive value for King Dive strategies.
      </Typography>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Chip label="Cost: 35k Ore" size="small" sx={{ bgcolor: 'rgba(33, 150, 243, 0.1)', color: '#2196f3', border: '1px solid rgba(33, 150, 243, 0.3)' }} />
        <Chip label="+12% DPS" size="small" sx={{ bgcolor: 'rgba(76, 175, 80, 0.1)', color: '#4caf50', border: '1px solid rgba(76, 175, 80, 0.3)' }} />
      </Box>
    </GlassCard>
  );
};

export default UpgradeROI;
