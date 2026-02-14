import React, { useState } from 'react';
import { Box, Typography, List, ListItem, ListItemAvatar, ListItemText, Avatar, IconButton, Button, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import GlassCard from '@components/common/GlassCard';
import { useAppContext } from '@context/AppContext';

const AccountManager = () => {
  const { state, addAccount, removeAccount, switchAccount } = useAppContext();
  const { accounts, activeAccount } = state;
  const [open, setOpen] = useState(false);
  const [newTag, setNewTag] = useState('');

  const handleAdd = () => {
    if (newTag) {
      addAccount(newTag.toUpperCase().startsWith('#') ? newTag : `#${newTag}`);
      setNewTag('');
      setOpen(false);
    }
  };

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle1">Managed Accounts</Typography>
        <Button 
          startIcon={<AddIcon />} 
          size="small" 
          variant="outlined" 
          onClick={() => setOpen(true)}
        >
          Add
        </Button>
      </Box>

      <List disablePadding>
        {accounts.map((tag) => (
          <ListItem
            key={tag}
            sx={{ 
              bgcolor: tag === activeAccount ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
              borderRadius: 2,
              mb: 1,
              border: tag === activeAccount ? '1px solid rgba(212, 175, 55, 0.3)' : '1px solid transparent'
            }}
            secondaryAction={
              <IconButton edge="end" onClick={(e) => { e.stopPropagation(); removeAccount(tag); }}>
                <DeleteIcon color="error" fontSize="small" />
              </IconButton>
            }
            button
            onClick={() => switchAccount(tag)}
          >
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: tag === activeAccount ? '#d4af37' : 'rgba(255,255,255,0.1)' }}>
                {tag.substring(1, 3)}
              </Avatar>
            </ListItemAvatar>
            <ListItemText 
              primary={tag} 
              secondary={tag === activeAccount ? "Active" : "Tap to switch"}
              secondaryTypographyProps={{ color: tag === activeAccount ? 'primary' : 'text.secondary' }}
            />
            {tag === activeAccount && <CheckCircleIcon color="primary" sx={{ mr: 2 }} />}
          </ListItem>
        ))}
        {accounts.length === 0 && (
          <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 2 }}>
            No accounts saved. Add one to get started.
          </Typography>
        )}
      </List>

      {/* Add Account Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { bgcolor: '#1e0a3e', border: '1px solid #d4af37' } }}>
        <DialogTitle sx={{ color: '#fff' }}>Add Player Tag</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Player Tag (e.g. #2P09...)"
            fullWidth
            variant="outlined"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            InputProps={{ style: { color: '#fff' } }}
            InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
          <Button onClick={handleAdd} variant="contained" color="primary">Add</Button>
        </DialogActions>
      </Dialog>
    </GlassCard>
  );
};

export default AccountManager;
