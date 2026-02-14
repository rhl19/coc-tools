import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import GlassCard from '@components/common/GlassCard';
import BuildIcon from '@mui/icons-material/Build';

const BuilderTimeline = () => {
  // Mock Builder Data
  const builders = [
    { id: 1, task: 'Archer Queen', timeLeft: '2d 4h', progress: 80, icon: '/favicon.svg' },
    { id: 2, task: 'X-Bow', timeLeft: '5d 12h', progress: 45, icon: null },
    { id: 3, task: 'Wizard Tower', timeLeft: '6d 1h', progress: 30, icon: null },
    { id: 4, task: 'Idle', timeLeft: null, progress: 0, icon: null },
    { id: 5, task: 'Idle', timeLeft: null, progress: 0, icon: null },
    { id: 6, task: 'Master Builder', timeLeft: 'Idle', progress: 0, icon: null, isMaster: true },
  ];

  const total = builders.length;
  const busy = builders.filter(b => b.progress > 0).length;

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="subtitle2">Builder Status</Typography>
        <Typography variant="caption" color={busy === total ? 'error.main' : 'success.main'}>
          {busy}/{total} Busy
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {builders.map((builder) => (
          <Box key={builder.id} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Builder Icon */}
            <Avatar 
              sx={{ 
                width: 32, 
                height: 32, 
                bgcolor: builder.progress > 0 ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                border: `1px solid ${builder.progress > 0 ? '#d4af37' : 'rgba(255,255,255,0.2)'}`
              }}
            >
              <BuildIcon sx={{ fontSize: 16, color: builder.progress > 0 ? '#d4af37' : 'text.disabled' }} />
            </Avatar>

            {/* Progress Bar & Info */}
            <Box sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                  {builder.task}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {builder.timeLeft || 'Zzz'}
                </Typography>
              </Box>
              
              <Box 
                sx={{ 
                  width: '100%', 
                  height: 6, 
                  bgcolor: 'rgba(255,255,255,0.05)', 
                  borderRadius: 3, 
                  overflow: 'hidden' 
                }}
              >
                <Box 
                  sx={{ 
                    width: `${builder.progress}%`, 
                    height: '100%', 
                    bgcolor: builder.isMaster ? '#2196f3' : '#d4af37',
                    borderRadius: 3,
                    transition: 'width 1s ease-in-out'
                  }} 
                />
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </GlassCard>
  );
};

export default BuilderTimeline;
