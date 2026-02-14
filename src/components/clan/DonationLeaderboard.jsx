import React from 'react';
import { Box, Typography, Avatar, List, ListItem, ListItemAvatar, ListItemText, Chip } from '@mui/material';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import GlassCard from '@components/common/GlassCard';

const DonationLeaderboard = ({ members }) => {
  // Sort by donations
  const sorted = [...(members || [])].sort((a, b) => b.donations - a.donations).slice(0, 5);

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="subtitle2">Top Donators</Typography>
        <Typography variant="caption" color="text.secondary">Current Season</Typography>
      </Box>

      <List disablePadding>
        {sorted.map((member, index) => (
          <ListItem 
            key={member.tag} 
            disableGutters
            sx={{ 
              py: 1, 
              borderBottom: index < sorted.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' 
            }}
          >
            <Typography 
              variant="h6" 
              sx={{ 
                width: 24, 
                mr: 2, 
                textAlign: 'center', 
                color: index === 0 ? '#d4af37' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : 'text.disabled',
                fontWeight: 'bold',
                fontFamily: 'Orbitron'
              }}
            >
              {index + 1}
            </Typography>
            
            <ListItemAvatar>
              <Avatar 
                sx={{ 
                  bgcolor: 'rgba(255,255,255,0.05)', 
                  width: 32, 
                  height: 32,
                  fontSize: '0.8rem'
                }}
              >
                {member.name[0]}
              </Avatar>
            </ListItemAvatar>
            
            <ListItemText 
              primary={member.name}
              primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
              secondary={`Ratio: ${(member.donations / (member.donationsReceived || 1)).toFixed(1)}`}
              secondaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
            />
            
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2" color="success.main" fontWeight="bold">
                {member.donations}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                Donated
              </Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </GlassCard>
  );
};

export default DonationLeaderboard;
