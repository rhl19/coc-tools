import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Avatar, Box, Badge } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import { useAppContext } from '@context/AppContext';
import { getInitials } from '@utils/helpers';

const AppHeader = ({ title, onMenuClick }) => {
  const { state } = useAppContext();
  const { player, activeAccount } = state;

  // Format title for display
  const displayTitle = title 
    ? title.charAt(0).toUpperCase() + title.slice(1).replace('-', ' ') 
    : 'Clash Intelligence';

  return (
    <AppBar position="sticky" elevation={0} sx={{ zIndex: 900 }}>
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64, pt: 'env(safe-area-inset-top, 0px)' }}>
        
        {/* Left: Logo/Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box 
            component="img" 
            src="/icon-192x192.svg" 
            alt="Logo" 
            sx={{ width: 32, height: 32, filter: 'drop-shadow(0 0 5px rgba(212,175,55,0.5))' }} 
          />
          <Typography 
            variant="h6" 
            component="div" 
            className="font-clash"
            sx={{ 
              fontSize: '0.9rem', 
              color: 'primary.main',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}
          >
            {displayTitle}
          </Typography>
        </Box>

        {/* Right: Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          
          {/* Active Player Indicator */}
          {player && (
            <Box 
              sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'flex-end', 
                mr: 1,
                display: { xs: 'none', sm: 'flex' } 
              }}
            >
              <Typography variant="subtitle2" sx={{ lineHeight: 1 }}>
                {player.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                TH{player.townHallLevel}
              </Typography>
            </Box>
          )}

          {/* Player Avatar / Account Switcher Trigger */}
          <IconButton onClick={onMenuClick} sx={{ p: 0.5 }}>
            <Avatar 
              sx={{ 
                bgcolor: 'secondary.main', 
                width: 36, 
                height: 36,
                border: '2px solid',
                borderColor: 'primary.main'
              }}
            >
              {player ? getInitials(player.name) : <MenuIcon />}
            </Avatar>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default AppHeader;
