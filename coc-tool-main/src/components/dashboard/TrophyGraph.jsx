import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import GlassCard from '@components/common/GlassCard';

const TrophyGraph = ({ history }) => {
  const data = useMemo(() => {
    if (!history?.length) return [];
    return history.map(snap => ({
      date: new Date(snap.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      trophies: snap.trophies,
    }));
  }, [history]);

  if (data.length < 2) {
    return (
      <GlassCard>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>📈 Trophy History</Typography>
        <Typography variant="body2" color="text.secondary">
          Trophy history will appear here after multiple syncs over time.
        </Typography>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 2 }}>📈 Trophy Performance</Typography>
      <Box sx={{ width: '100%', height: 200 }}>
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorTr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0d0015', border: '1px solid #d4af37', borderRadius: 8 }} itemStyle={{ color: '#d4af37' }} />
            <Area type="monotone" dataKey="trophies" stroke="#d4af37" strokeWidth={3} fill="url(#colorTr)" animationDuration={1500} />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </GlassCard>
  );
};

export default TrophyGraph;
