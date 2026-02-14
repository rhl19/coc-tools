import React from 'react';
import { Box, Typography, Button, Divider } from '@mui/material';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import GlassCard from '@components/common/GlassCard';

const WeaknessReport = () => {
  return (
    <GlassCard 
      sx={{ 
        border: '1px solid rgba(244, 67, 54, 0.3)', 
        background: 'linear-gradient(180deg, rgba(244, 67, 54, 0.05) 0%, rgba(0,0,0,0) 100%)' 
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <ReportProblemIcon color="error" />
        <Typography variant="subtitle2" sx={{ color: 'error.main', fontWeight: 'bold' }}>
          STRUCTURAL WEAKNESS
        </Typography>
      </Box>

      <Typography variant="body2" paragraph>
        <strong>Zap Value:</strong> 2 Air Defenses and the Eagle Artillery can be damaged by the same Earthquake spell radius.
      </Typography>
      
      <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.1)' }} />
      
      <Typography variant="body2" paragraph>
        <strong>Queen Walk:</strong> The Town Hall compartment is open from the 6 o'clock side, making it vulnerable to Queen Charge without Wall Breakers.
      </Typography>

      <Button variant="outlined" color="error" fullWidth sx={{ mt: 1 }}>
        View Fix Suggestions
      </Button>
    </GlassCard>
  );
};

export default WeaknessReport;
