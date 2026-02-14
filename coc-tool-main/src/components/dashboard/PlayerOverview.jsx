import React from 'react';
import { Box, Avatar, Typography, Grid, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import GlassCard from '@components/common/GlassCard';
import ProgressBar from '@components/common/ProgressBar';
import { getInitials } from '@utils/helpers';

const PlayerOverview = ({ player }) => {
  if (!player) return null;

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        {/* Avatar & Level */}
        <Box sx={{ position: 'relative', mr: 2 }}>
          <Avatar 
            sx={{ 
              width: 80, 
              height: 80, 
              bgcolor: 'secondary.main',
              border: '3px solid #d4af37',
              boxShadow: '0 0 15px rgba(212, 175, 55, 0.4)'
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
              {getInitials(player.name)}
            </Typography>
          </Avatar>
          <Box 
            sx={{ 
              position: 'absolute', 
              bottom: -5, 
              right: -5, 
              bgcolor: '#1a0533', 
              color: '#d4af37',
              border: '1px solid #d4af37',
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '0.8rem'
            }}
          >
            {player.expLevel}
          </Box>
        </Box>

        {/* Name & Tag */}
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 700, mb: 0.5 }}>
            {player.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
            {player.tag}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            {player.role && (
              <Chip 
                label={player.role === 'leader' ? 'Leader' : player.role === 'coLeader' ? 'Co-Leader' : player.role === 'admin' ? 'Elder' : 'Member'} 
                size="small" 
                color="primary" 
                variant="outlined"
              />
            )}
            <Chip 
              label={`TH ${player.townHallLevel}`} 
              size="small" 
              sx={{ 
                bgcolor: 'rgba(212, 175, 55, 0.1)', 
                color: '#d4af37', 
                fontWeight: 'bold',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}
            />
          </Box>
        </Box>

        {/* League Icon (if available) */}
        {player.league?.icon && (
          <Box 
            component="img" 
            src={player.league.icon} 
            alt={player.league.name}
            sx={{ width: 60, height: 60, filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.5))' }} 
          />
        )}
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">Trophies</Typography>
          <Typography variant="h6" sx={{ color: '#d4af37', fontWeight: 'bold' }}>
            {player.trophies.toLocaleString()}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">Best Trophies</Typography>
          <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
            {player.bestTrophies.toLocaleString()}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">War Stars</Typography>
          <Typography variant="h6" sx={{ color: '#ff9800', fontWeight: 'bold' }}>
            {player.warStars.toLocaleString()}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="caption" color="text.secondary">Donations</Typography>
          <Typography variant="h6" sx={{ color: '#4caf50', fontWeight: 'bold' }}>
            {player.donations?.toLocaleString() || 0}
          </Typography>
        </Grid>
      </Grid>
    </GlassCard>
  );
};

export default PlayerOverview;
