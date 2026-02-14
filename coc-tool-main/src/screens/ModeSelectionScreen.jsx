import React from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import MergeIcon from '@mui/icons-material/Merge';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import { motion } from 'framer-motion';
import { useAuth } from '@context/AuthContext';

const modes = [
  {
    id: 'api',
    title: 'API Mode',
    desc: 'Connect with your CoC API token for live player & clan data.',
    icon: <VpnKeyIcon sx={{ fontSize: 36 }} />,
    color: '#d4af37',
  },
  {
    id: 'json',
    title: 'JSON Mode',
    desc: 'Upload or paste your village JSON data for deep base analysis.',
    icon: <UploadFileIcon sx={{ fontSize: 36 }} />,
    color: '#c52695',
  },
  {
    id: 'combined',
    title: 'Combined Mode',
    desc: 'Use both API data and JSON uploads for full analytics.',
    icon: <MergeIcon sx={{ fontSize: 36 }} />,
    color: '#4caf50',
  },
];

const ModeSelectionScreen = () => {
  const { selectMode } = useAuth();

  return (
    <Box sx={{
      minHeight: '100dvh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', p: 3,
      background: 'radial-gradient(ellipse at center, #2d1b69 0%, #0d0015 100%)',
    }}>
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
        <Box component="img" src="/icon-192x192.svg"
          sx={{ width: 100, height: 100, mb: 3, filter: 'drop-shadow(0 0 20px rgba(212,175,55,0.4))' }} />
      </motion.div>

      <Typography variant="h5" className="font-clash" sx={{ mb: 1, textAlign: 'center' }}>
        Clash Intelligence Pro
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4, textAlign: 'center' }}>
        Choose how you want to use the app
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', maxWidth: 360 }}>
        {modes.map((mode, i) => (
          <Paper key={mode.id}
            component={motion.div}
            initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.15 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => selectMode(mode.id)}
            sx={{
              p: 2.5, cursor: 'pointer', bgcolor: 'rgba(255,255,255,0.04)',
              border: `1px solid ${mode.color}40`, '&:hover': { bgcolor: `${mode.color}10` },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ color: mode.color }}>{mode.icon}</Box>
              <Box>
                <Typography variant="h6" sx={{ color: mode.color, fontSize: '1rem' }}>{mode.title}</Typography>
                <Typography variant="caption" color="text.secondary">{mode.desc}</Typography>
              </Box>
            </Box>
          </Paper>
        ))}

        <Button variant="text" sx={{ mt: 2, color: 'text.disabled' }}
          startIcon={<SportsEsportsIcon />}
          onClick={() => selectMode('guest')}>
          Continue as Guest (Demo)
        </Button>
      </Box>
    </Box>
  );
};

export default ModeSelectionScreen;
