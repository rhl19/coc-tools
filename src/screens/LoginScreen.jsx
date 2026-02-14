import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, Alert, Link,
  Accordion, AccordionSummary, AccordionDetails, InputAdornment, IconButton,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useAuth } from '@context/AuthContext';
import { useAppContext } from '@context/AppContext';
import LoadingScreen from '@components/common/LoadingScreen';

const LoginScreen = ({ onComplete }) => {
  const { login, appMode, setTokenDirect, completeSetup } = useAuth();
  const { addAccount } = useAppContext();

  const [token, setToken] = useState('');
  const [playerTag, setPlayerTag] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const needsToken = appMode === 'api' || appMode === 'combined';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!playerTag || playerTag.length < 3) {
      setError('Please enter a valid player tag (e.g., #2PP)');
      return;
    }

    if (needsToken && (!token || token.length < 10)) {
      setError('Please enter a valid API token.');
      return;
    }

    setLoading(true);

    if (needsToken) {
      const success = await login(token);
      if (!success) {
        setError('Token verification failed. It may be invalid or your IP is not whitelisted. You can still save it and try.');
        setTokenDirect(token);
      }
    }

    const formattedTag = playerTag.toUpperCase().startsWith('#') ? playerTag.toUpperCase() : `#${playerTag.toUpperCase()}`;
    addAccount(formattedTag);
    completeSetup();
    setLoading(false);
    if (onComplete) onComplete();
  };

  if (loading) return <LoadingScreen message="Connecting..." />;

  return (
    <Box sx={{
      minHeight: '100dvh', p: 3, display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
    }}>
      <Box component="img" src="/favicon.svg" sx={{ width: 48, height: 48, mb: 2 }} />
      <Typography variant="h5" className="font-clash" gutterBottom>
        {needsToken ? 'API Setup' : 'Player Setup'}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 340, textAlign: 'center' }}>
        {needsToken
          ? 'Enter your CoC API Token and Player Tag to connect.'
          : 'Enter your Player Tag to get started.'}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', maxWidth: 380 }}>
        {/* API Token (for API/Combined mode) */}
        {needsToken && (
          <>
            <TextField label="CoC API Token" variant="outlined" fullWidth value={token}
              onChange={(e) => setToken(e.target.value)} margin="normal"
              type={showToken ? 'text' : 'password'}
              placeholder="eyJ0eXAiOi..."
              InputProps={{
                style: { color: '#fff' },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowToken(!showToken)} edge="end" sx={{ color: 'text.secondary' }}>
                      {showToken ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Accordion sx={{ bgcolor: 'transparent', boxShadow: 'none', mb: 1, '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'text.secondary' }} />}>
                <Typography variant="caption" color="primary">How to get API Token?</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="caption" color="text.secondary">
                  1. Go to{' '}
                  <Link href="https://developer.clashofclans.com" target="_blank" color="primary">
                    developer.clashofclans.com
                  </Link><br />
                  2. Create an account or login<br />
                  3. Create a new API Key with your current IP address<br />
                  4. Copy the token and paste it here
                </Typography>
              </AccordionDetails>
            </Accordion>
          </>
        )}

        {/* Player Tag (always required) */}
        <TextField label="Player Tag" variant="outlined" fullWidth value={playerTag}
          onChange={(e) => setPlayerTag(e.target.value)} margin="normal"
          placeholder="#2PP0CJUL8"
          InputProps={{ style: { color: '#fff' } }}
          helperText="Find your tag in-game under Profile"
        />

        {error && <Alert severity="warning" sx={{ mt: 1, mb: 1 }}>{error}</Alert>}

        <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 2 }}
          disabled={!playerTag}>
          {needsToken ? 'Connect & Start' : 'Start Dashboard'}
        </Button>
      </Box>
    </Box>
  );
};

export default LoginScreen;
