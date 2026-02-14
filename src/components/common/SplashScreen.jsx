import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const SplashScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800); // 2.8s splash duration
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'radial-gradient(ellipse at center, #1a0533 0%, #0d0015 80%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Animated Logo Container */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Box 
          component="img" 
          src="/icon-512x512.svg" 
          alt="Logo"
          sx={{ 
            width: 140, 
            height: 140, 
            mb: 4,
            filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.4))'
          }} 
        />
      </motion.div>

      {/* Text Animation */}
      <Box sx={{ textAlign: 'center' }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Typography 
            variant="h4" 
            className="font-clash"
            sx={{ 
              color: '#fff', 
              textShadow: '0 2px 0 #000',
              mb: 1
            }}
          >
            Clash
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Typography 
            variant="h5" 
            className="font-clash"
            sx={{ 
              color: 'primary.main',
              textShadow: '0 2px 4px rgba(0,0,0,0.8)'
            }}
          >
            Intelligence Pro
          </Typography>
        </motion.div>
      </Box>

      {/* Loading Bar */}
      <Box 
        sx={{ 
          width: 200, 
          height: 4, 
          bgcolor: 'rgba(255,255,255,0.1)', 
          borderRadius: 2, 
          mt: 6,
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5, 
            ease: "easeInOut" 
          }}
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
          }}
        />
      </Box>
      
      <Typography variant="caption" sx={{ mt: 2, color: 'text.disabled', letterSpacing: 1 }}>
        Initializing Strategy Engine...
      </Typography>
    </Box>
  );
};

export default SplashScreen;
