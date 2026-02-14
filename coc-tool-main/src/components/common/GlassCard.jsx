import React from 'react';
import { Card, CardContent, Box } from '@mui/material';

const GlassCard = ({ children, sx = {}, noPadding = false, ...props }) => {
  return (
    <Card
      {...props}
      sx={{
        background: 'rgba(20, 10, 40, 0.65)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        borderRadius: 3,
        overflow: 'hidden',
        ...sx
      }}
    >
      {noPadding ? children : <CardContent>{children}</CardContent>}
    </Card>
  );
};

export default GlassCard;
