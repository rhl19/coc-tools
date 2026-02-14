import React from 'react';
import { Box, Typography, Avatar, List, ListItem, ListItemAvatar, ListItemText, IconButton } from '@mui/material';
import TimerOffIcon from '@mui/icons-material/TimerOff';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import GlassCard from '@components/common/GlassCard';

const InactiveDetector = ({ members }) => {
  // Logic: Inactive if 0 attacks won + 0 donations received in 2 weeks (mock data filter)
  // Since API doesn't give "last online", we infer from activity stats
  const inactive = (members || []).filter(m => m.donations === 0 && m.donationsReceived === 0 && m.attackWins === 0).slice(0, 3);

  if (inactive.length === 0) return null;

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <TimerOffIcon color="error" />
        <Typography variant="subtitle2" color="error.main">Inactive Members</Typography>
      </Box>

      <List disablePadding>
        {inactive.map((member) => (
          <ListItem 
            key={member.tag}
            disableGutters
            secondaryAction={
              <IconButton edge="end" size="small" color="error">
                <PersonRemoveIcon fontSize="small" />
              </IconButton>
            }
          >
            <ListItemAvatar>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'rgba(244, 67, 54, 0.1)', color: '#f44336' }}>
                !
              </Avatar>
            </ListItemAvatar>
            <ListItemText 
              primary={member.name}
              secondary={`${member.role} • 0 Activity`}
              primaryTypographyProps={{ variant: 'body2' }}
              secondaryTypographyProps={{ variant: 'caption' }}
            />
          </ListItem>
        ))}
      </List>
    </GlassCard>
  );
};

export default InactiveDetector;
