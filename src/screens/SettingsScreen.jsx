import React, { useState } from 'react';
import { Box, Grid, Typography, Button, TextField, Alert } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import AccountManager from '@components/settings/AccountManager';
import ThemeToggle from '@components/settings/ThemeToggle';
import DataManagement from '@components/settings/DataManagement';
import AboutSection from '@components/settings/AboutSection';
import GlassCard from '@components/common/GlassCard';
import { useAuth } from '@context/AuthContext';

const SettingsScreen = () => {
  const { logout, apiToken, setTokenDirect } = useAuth();
  const [newToken, setNewToken] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSaveToken = () => {
    if (newToken.length > 10) {
      setTokenDirect(newToken);
      setNewToken('');
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 2 }}>Settings</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}><AccountManager /></Grid>

        {/* API Token Management */}
        <Grid item xs={12}>
          <GlassCard>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <VpnKeyIcon color="primary" />
              <Typography variant="subtitle1">API Token</Typography>
            </Box>
            <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
              {apiToken ? `Current: ${apiToken.substring(0, 15)}...` : 'No token set'}
            </Typography>
            <TextField label="New API Token" variant="outlined" fullWidth size="small"
              value={newToken} onChange={(e) => setNewToken(e.target.value)} type="password"
              InputProps={{ style: { color: '#fff' } }} sx={{ mb: 1 }} />
            <Button variant="outlined" onClick={handleSaveToken} disabled={newToken.length < 10}>Save Token</Button>
            {saved && <Alert severity="success" sx={{ mt: 1 }}>Token saved!</Alert>}
          </GlassCard>
        </Grid>

        <Grid item xs={12}><ThemeToggle /></Grid>
        <Grid item xs={12}><DataManagement /></Grid>
        <Grid item xs={12}>
          <Button variant="outlined" color="error" fullWidth startIcon={<LogoutIcon />} onClick={logout}>Log Out</Button>
        </Grid>
        <Grid item xs={12}><AboutSection /></Grid>
      </Grid>
    </Box>
  );
};

export default SettingsScreen;
