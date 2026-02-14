import React from 'react';
import { Snackbar, Alert, Slide, Button } from '@mui/material';

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

const ToastNotification = ({ 
  open, 
  message, 
  severity = 'info', 
  action, 
  onClose 
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={4000}
      onClose={onClose}
      TransitionComponent={SlideTransition}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{ 
        bottom: { xs: 80, sm: 24 } // Move up above bottom nav on mobile
      }}
    >
      <Alert 
        onClose={onClose} 
        severity={severity} 
        variant="filled"
        sx={{ 
          width: '100%', 
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.1)',
          alignItems: 'center'
        }}
        action={
          action ? (
            <Button color="inherit" size="small" onClick={action.onClick}>
              {action.label}
            </Button>
          ) : null
        }
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default ToastNotification;
