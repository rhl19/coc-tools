import React from 'react';
import { Paper, BottomNavigation, BottomNavigationAction, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BuildIcon from '@mui/icons-material/Build'; // Upgrade
import ShieldIcon from '@mui/icons-material/Shield'; // War
import GroupsIcon from '@mui/icons-material/Groups'; // Clan
import InsightsIcon from '@mui/icons-material/Insights'; // Analytics

const BottomNav = ({ currentScreen, onNavigate }) => {
  // Define navigation items
  const navItems = [
    { label: 'Dash', value: 'dashboard', icon: <DashboardIcon /> },
    { label: 'Upgrades', value: 'upgrades', icon: <BuildIcon /> },
    { label: 'War', value: 'war', icon: <ShieldIcon /> },
    { label: 'Clan', value: 'clan', icon: <GroupsIcon /> },
    { label: 'Stats', value: 'analytics', icon: <InsightsIcon /> },
  ];

  return (
    <Paper 
      sx={{ 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1000,
        borderRadius: 0,
        pb: 'env(safe-area-inset-bottom, 0px)' // Handle iPhone Home Bar
      }} 
      elevation={3}
    >
      <BottomNavigation
        showLabels
        value={currentScreen}
        onChange={(event, newValue) => {
          onNavigate(newValue);
        }}
        sx={{
          height: 65, // Taller for touch targets
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto', // Allow fitting 5 icons
            padding: '6px 0 8px',
          }
        }}
      >
        {navItems.map((item) => (
          <BottomNavigationAction
            key={item.value}
            label={item.label}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
