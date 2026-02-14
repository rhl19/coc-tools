import React, { useState } from 'react';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import GlassCard from '@components/common/GlassCard';
import { storageService } from '@services/storageService';

const DataManagement = () => {
  const [clearing, setClearing] = useState(false);

  const handleClearCache = async () => {
    setClearing(true);
    localStorage.clear();
    await storageService.clearAll();
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <GlassCard>
      <Typography variant="subtitle1" gutterBottom>Data & Storage</Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="body2">Clear App Cache</Typography>
            <Typography variant="caption" color="text.secondary">
              Fixes sync issues. Requires re-login.
            </Typography>
          </Box>
          <Button 
            variant="outlined" 
            color="error" 
            startIcon={clearing ? <CircularProgress size={20} color="error" /> : <DeleteForeverIcon />}
            onClick={handleClearCache}
            disabled={clearing}
          >
            Clear
          </Button>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="body2">Force Sync</Typography>
            <Typography variant="caption" color="text.secondary">
              Refresh all data from API immediately.
            </Typography>
          </Box>
          <Button variant="outlined" color="primary" startIcon={<CloudSyncIcon />}>
            Sync
          </Button>
        </Box>
      </Box>
    </GlassCard>
  );
};

export default DataManagement;
