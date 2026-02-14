import React, { useState } from 'react';
import { Box, Tabs, Tab, List, ListItem, ListItemAvatar, Avatar, ListItemText, Typography, Chip } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import ScienceIcon from '@mui/icons-material/Science';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GlassCard from '@components/common/GlassCard';
import EmptyState from '@components/common/EmptyState';

const UpgradeList = ({ upgrades }) => {
  const [tab, setTab] = useState(0);
  if (!upgrades) return <EmptyState title="No Upgrade Data" />;

  const lists = [upgrades.troops || [], upgrades.heroes || [], upgrades.spells || []];
  const current = lists[tab].slice(0, 20);

  return (
    <GlassCard noPadding>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="fullWidth" textColor="primary" indicatorColor="primary">
          <Tab icon={<BuildIcon fontSize="small" />} label={`Troops (${lists[0].length})`} />
          <Tab icon={<EmojiEventsIcon fontSize="small" />} label={`Heroes (${lists[1].length})`} />
          <Tab icon={<ScienceIcon fontSize="small" />} label={`Spells (${lists[2].length})`} />
        </Tabs>
      </Box>
      <List sx={{ maxHeight: 400, overflow: 'auto' }}>
        {current.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ p: 3, textAlign: 'center' }}>All maxed! 🎉</Typography>
        ) : current.map((item, i) => (
          <ListItem key={i} divider={i < current.length - 1}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'rgba(212,175,55,0.1)', border: '1px solid #d4af37' }}>
                <Typography variant="caption" color="primary" fontWeight="bold">{item.level}</Typography>
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={<Typography variant="body2" fontWeight="600">{item.name}</Typography>}
              secondary={`Level ${item.level} → ${item.maxLevel} (${item.remaining} upgrades left)`}
            />
            {item.remaining >= 3 && <Chip label="BEHIND" size="small" color="error" sx={{ height: 18, fontSize: '0.6rem' }} />}
          </ListItem>
        ))}
      </List>
    </GlassCard>
  );
};

export default UpgradeList;
