import React from 'react';
import { Box, Typography, Link } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import { APP_NAME, VERSION } from '@utils/constants';

const AboutSection = () => {
  return (
    <GlassCard sx={{ textAlign: 'center', py: 4 }}>
      <Box 
        component="img" 
        src="/icon-192x192.svg" 
        sx={{ width: 64, height: 64, mb: 2, filter: 'drop-shadow(0 0 10px rgba(212,175,55,0.3))' }} 
      />
      <Typography variant="h6" className="font-clash" color="primary">
        {APP_NAME}
      </Typography>
      <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
        v{VERSION}
      </Typography>

      <Typography variant="body2" sx={{ mt: 2, px: 2, color: 'text.secondary' }}>
        Clash Intelligence Pro is a fan-made strategic companion for Clash of Clans. 
        Not affiliated with Supercell.
      </Typography>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Link href="#" color="primary" underline="hover" variant="caption">Privacy Policy</Link>
        <Link href="#" color="primary" underline="hover" variant="caption">Terms of Service</Link>
        <Link href="#" color="primary" underline="hover" variant="caption">Support</Link>
      </Box>
    </GlassCard>
  );
};

export default AboutSection;
