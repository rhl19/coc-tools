import React, { useState } from 'react';
import { Box, Typography, Slider, Button } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GlassCard from '@components/common/GlassCard';

const HeroMaxCalc = ({ player }) => {
  const maxFromAPI = player?.heroes?.filter(h => h.village === 'home').reduce((max, h) => Math.max(max, h.maxLevel), 80) || 80;
  const lowestHero = player?.heroes?.filter(h => h.village === 'home').reduce((min, h) => Math.min(min, h.level), maxFromAPI) || 1;

  const [currentLevel, setCurrentLevel] = useState(lowestHero);
  const [builders, setBuilders] = useState(1);
  const [days, setDays] = useState(null);

  const handleCalc = () => {
    const levelsNeeded = maxFromAPI - currentLevel;
    const totalDays = levelsNeeded * 7;
    setDays(Math.ceil(totalDays / builders));
  };

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <AccessTimeIcon color="secondary" />
        <Typography variant="subtitle2">Hero Max Calculator</Typography>
      </Box>
      <Typography variant="caption">Current Level: {currentLevel}</Typography>
      <Slider value={currentLevel} onChange={(e, v) => setCurrentLevel(v)} min={1} max={maxFromAPI} valueLabelDisplay="auto" sx={{ mb: 2, color: '#c52695' }} />
      <Typography variant="caption">Builders: {builders}</Typography>
      <Slider value={builders} onChange={(e, v) => setBuilders(v)} min={1} max={4} step={1} marks sx={{ mb: 2 }} />
      <Button variant="outlined" color="secondary" fullWidth onClick={handleCalc}>Calculate</Button>
      {days !== null && (
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ color: '#c52695', fontWeight: 'bold' }}>
            {Math.floor(days / 30)}mo {days % 30}d
          </Typography>
          <Typography variant="caption" color="text.secondary">To reach Level {maxFromAPI}</Typography>
        </Box>
      )}
    </GlassCard>
  );
};

export default HeroMaxCalc;
