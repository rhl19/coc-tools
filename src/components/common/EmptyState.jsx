import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const EmptyState = ({ 
  title = "No Data Available", 
  message = "Sync your account to see data here.", 
  actionLabel, 
  onAction 
}) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        py: 8,
        px: 2,
        textAlign: 'center',
        opacity: 0.7
      }}
    >
      <InfoOutlinedIcon sx={{ fontSize: 48, mb: 2, color: 'text.disabled' }} />
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 300, mb: 3 }}>
        {message}
      </Typography>
      
      {actionLabel && onAction && (
        <Button variant="outlined" color="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

export default EmptyState;
