import React from 'react';
import { Box, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '@components/common/GlassCard';

const WarParticipation = ({ clan, warLog }) => {
  if (!warLog?.length) {
    return (
      <GlassCard>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>War History</Typography>
        <Typography variant="body2" color="text.secondary">
          {clan?.isWarLogPublic === false ? 'War log is private.' : 'No war log data available.'}
        </Typography>
      </GlassCard>
    );
  }

  const data = warLog.slice(0, 10).reverse().map((w, i) => ({
    name: `W${i + 1}`,
    stars: w.clan?.stars || 0,
    enemyStars: w.opponent?.stars || 0,
    result: w.result,
  }));

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>Recent Wars</Typography>
      <Box sx={{ width: '100%', height: 180 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} />
            <Tooltip contentStyle={{ backgroundColor: '#0d0015', borderRadius: 8, borderColor: '#d4af37' }} />
            <Bar dataKey="stars" fill="#4caf50" name="Our Stars" />
            <Bar dataKey="enemyStars" fill="#f44336" name="Enemy Stars" />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </GlassCard>
  );
};

export default WarParticipation;
