import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import EmptyState from '@components/common/EmptyState';

const HeroStrength = ({ heroes }) => {
  if (!heroes?.length) return <EmptyState title="No Heroes" message="Hero data unavailable." />;

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Hero Levels</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
        {heroes.map((hero, i) => {
          const pct = hero.maxLevel > 0 ? (hero.level / hero.maxLevel) * 100 : 0;
          return (
            <Box key={i} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar sx={{ width: 24, height: 24, bgcolor: 'rgba(212,175,55,0.2)' }}>{hero.name[0]}</Avatar>
                <Typography variant="caption" noWrap sx={{ flexGrow: 1 }}>{hero.name}</Typography>
                <Typography variant="caption" color="text.secondary">{hero.level}/{hero.maxLevel}</Typography>
              </Box>
              <Box sx={{ height: 4, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                <Box sx={{ width: `${pct}%`, height: '100%', bgcolor: pct >= 100 ? '#d4af37' : '#c52695' }} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </GlassCard>
  );
};

export default HeroStrength;
