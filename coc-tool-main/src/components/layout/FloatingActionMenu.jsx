import React, { useState } from 'react';
import { Fab, Zoom, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SyncIcon from '@mui/icons-material/Sync';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';

const FloatingActionMenu = ({ actions = [] }) => {
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen(!open);
  };

  return (
    <Box 
      sx={{ 
        position: 'fixed', 
        bottom: 80, // Above BottomNav
        right: 16, 
        zIndex: 1050,
        display: 'flex',
        flexDirection: 'column-reverse',
        alignItems: 'center',
        gap: 2
      }}
    >
      {/* Main Trigger Button */}
      <Fab 
        color="primary" 
        aria-label="menu" 
        onClick={handleToggle}
        sx={{ 
          boxShadow: '0 4px 12px rgba(212, 175, 55, 0.4)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}
      >
        {open ? <CloseIcon /> : <AddIcon />}
      </Fab>

      {/* Action Buttons */}
      {actions.map((action, index) => (
        <Zoom key={action.label} in={open} style={{ transitionDelay: `${index * 50}ms` }}>
          <Fab 
            size="small" 
            color="secondary" 
            aria-label={action.label}
            onClick={() => {
              action.onClick();
              setOpen(false);
            }}
            sx={{ boxShadow: '0 4px 8px rgba(0,0,0,0.4)' }}
          >
            {action.icon}
          </Fab>
        </Zoom>
      ))}
    </Box>
  );
};

export default FloatingActionMenu;
