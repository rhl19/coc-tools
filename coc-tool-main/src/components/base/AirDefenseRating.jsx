import React from 'react';
import { Box, Typography } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import { motion } from 'framer-motion';

const AirDefenseRating = ({ rating = 72 }) => {
  // Logic: Calculate based on AD levels, Sweeper placement, X-Bow mode
  // Using prop 'rating' for visualization

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle2">Air Defense</Typography>
        <Typography variant="h6" sx={{ color: '#2196f3', fontWeight: 'bold' }}>
          {rating}/100
        </Typography>
      </Box>

      {/* Visual Radar Animation */}
      <Box sx={{ height: 100, position: 'relative', overflow: 'hidden', borderRadius: 2, bgcolor: 'rgba(33, 150, 243, 0.1)' }}>
        <Box 
          sx={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            width: 200, 
            height: 200, 
            transform: 'translate(-50%, -50%)',
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(33, 150, 243, 0.4) 60deg, transparent 60deg)',
            borderRadius: '50%',
            animation: 'spin 4s linear infinite'
          }} 
        />
        <Box 
          sx={{ 
            position: 'absolute', 
            inset: 0, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}
        >
          <Typography variant="caption" sx={{ color: '#2196f3', fontWeight: 'bold' }}>
            SCANNING
          </Typography>
        </Box>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
        Vulnerable to: <span style={{ color: '#fff' }}>Zap Dragon</span>
      </Typography>
    </GlassCard>
  );
};

export default AirDefenseRating;
