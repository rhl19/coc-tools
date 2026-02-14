import React from 'react';
import { Box, Typography } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import GlassCard from '@components/common/GlassCard';

const WinRateChart = ({ attacksWon, defensesWon }) => {
  // Normally we'd want total attacks/defenses, but API only gives wins.
  // We'll visualize the ratio of Attack Wins vs Defense Wins as an activity metric.
  
  const data = [
    { name: 'Attack Wins', value: attacksWon, color: '#4caf50' },
    { name: 'Defense Wins', value: defensesWon, color: '#f44336' },
  ];

  const total = attacksWon + defensesWon;

  if (total === 0) {
    return (
      <GlassCard sx={{ height: '100%', minHeight: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="caption" color="text.disabled">No Recent Activity</Typography>
      </GlassCard>
    );
  }

  return (
    <GlassCard sx={{ height: '100%', minHeight: 180 }}>
      <Typography variant="subtitle2" sx={{ textAlign: 'center', mb: 1 }}>
        Victory Distribution
      </Typography>
      
      <Box sx={{ width: '100%', height: 120, position: 'relative' }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              innerRadius={35}
              outerRadius={50}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#0d0015', borderRadius: 8, border: '1px solid #d4af37' }}
              itemStyle={{ color: '#fff' }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <Box 
          sx={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            textAlign: 'center'
          }}
        >
          <Typography variant="h6" sx={{ fontSize: '0.9rem', fontWeight: 'bold' }}>
            {total}
          </Typography>
          <Typography variant="caption" sx={{ fontSize: '0.6rem', color: 'text.secondary' }}>
            WINS
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 1 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: '#4caf50', display: 'block' }}>Attack</Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{attacksWon}</Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" sx={{ color: '#f44336', display: 'block' }}>Defense</Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{defensesWon}</Typography>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default WinRateChart;
