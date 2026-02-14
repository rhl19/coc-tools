import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useAppContext } from '@context/AppContext';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const AccountSyncScreen = ({ onComplete }) => {
  const { state, refreshData } = useAppContext();
  const [status, setStatus] = useState('syncing');

  useEffect(() => {
    const sync = async () => {
      try {
        await refreshData();
        setStatus('done');
        setTimeout(() => { if (onComplete) onComplete(); }, 1200);
      } catch {
        setStatus('error');
        setTimeout(() => { if (onComplete) onComplete(); }, 2000);
      }
    };
    sync();
  }, []);

  return (
    <Box sx={{
      minHeight: '100dvh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', p: 4, textAlign: 'center',
    }}>
      {status === 'syncing' && (
        <>
          <CircularProgress size={60} sx={{ color: '#d4af37', mb: 3 }} />
          <Typography variant="h6" className="font-clash">Syncing Data</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Fetching your village data from Clash of Clans API...
          </Typography>
        </>
      )}
      {status === 'done' && (
        <>
          <CheckCircleIcon sx={{ fontSize: 60, color: '#4caf50', mb: 2 }} />
          <Typography variant="h6" className="font-clash">Sync Complete!</Typography>
        </>
      )}
      {status === 'error' && (
        <>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Could not sync live data. Showing cached/offline data if available.
          </Alert>
          <Typography variant="body2" color="text.secondary">Redirecting to dashboard...</Typography>
        </>
      )}
    </Box>
  );
};

export default AccountSyncScreen;
