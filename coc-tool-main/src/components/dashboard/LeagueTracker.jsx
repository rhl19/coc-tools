import React from 'react';
import { Box, Typography } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import ProgressBar from '@components/common/ProgressBar';

const LeagueTracker = ({ currentTrophies, league }) => {
  // Simple league thresholds for demo
  const LEAGUE_THRESHOLDS = {
    'Bronze': 400,
    'Silver': 800,
    'Gold': 1400,
    'Crystal': 2000,
    'Master': 2600,
    'Champion': 3200,
    'Titan': 4100,
    'Legend': 5000
  };

  // Determine next goal
  let nextLeague = 'Legend';
  let goal = 5000;
  
  if (currentTrophies < 400) { nextLeague = 'Bronze'; goal = 400; }
  else if (currentTrophies < 800) { nextLeague = 'Silver'; goal = 800; }
  else if (currentTrophies < 1400) { nextLeague = 'Gold'; goal = 1400; }
  else if (currentTrophies < 2000) { nextLeague = 'Crystal'; goal = 2000; }
  else if (currentTrophies < 2600) { nextLeague = 'Master'; goal = 2600; }
  else if (currentTrophies < 3200) { nextLeague = 'Champion'; goal = 3200; }
  else if (currentTrophies < 4100) { nextLeague = 'Titan'; goal = 4100; }
  else if (currentTrophies < 5000) { nextLeague = 'Legend'; goal = 5000; }
  else { nextLeague = 'Top 100'; goal = 6000; }

  const progress = Math.min(100, Math.max(0, (currentTrophies / goal) * 100));
  const diff = goal - currentTrophies;

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="subtitle2">League Goal</Typography>
        <Typography variant="caption" color="primary.main">
          {diff > 0 ? `${diff} to go` : 'Goal Reached!'}
        </Typography>
      </Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
        {league?.icon && (
          <Box component="img" src={league.icon} sx={{ width: 32, height: 32 }} />
        )}
        <Box sx={{ flexGrow: 1 }}>
           <Typography variant="h6" sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
             Next: <span style={{ color: '#fff', fontWeight: 'bold' }}>{nextLeague}</span>
           </Typography>
        </Box>
      </Box>

      <ProgressBar 
        value={currentTrophies} 
        max={goal} 
        color="secondary" 
        showValue={false} 
      />
    </GlassCard>
  );
};

export default LeagueTracker;
