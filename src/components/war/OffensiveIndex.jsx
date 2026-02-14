import React from 'react';
import { Box, Typography } from '@mui/material';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import GlassCard from '@components/common/GlassCard';
import { getOffensiveCapabilities } from '@utils/clashCalculators';

const OffensiveIndex = ({ player }) => {
  const data = getOffensiveCapabilities(player);
  if (!data.length) return null;

  const strongest = [...data].sort((a, b) => b.A - a.A)[0];

  return (
    <GlassCard>
      <Typography variant="subtitle2" sx={{ mb: 1, textAlign: 'center' }}>Offensive Capabilities</Typography>
      <Box sx={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#d4af37', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar name="Strength" dataKey="A" stroke="#c52695" strokeWidth={2} fill="#c52695" fillOpacity={0.4} />
          </RadarChart>
        </ResponsiveContainer>
      </Box>
      <Typography variant="caption" color="text.secondary" align="center" display="block">
        Strongest: <span style={{ color: '#c52695' }}>{strongest?.subject} ({strongest?.A}%)</span>
      </Typography>
    </GlassCard>
  );
};

export default OffensiveIndex;
