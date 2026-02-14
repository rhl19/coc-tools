import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { motion } from 'framer-motion';

const LoadingScreen = ({ message = "Loading Intelligence..." }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        minHeight: 300,
        gap: 3,
        p: 2
      }}
    >
      <Box sx={{ position: 'relative', width: 80, height: 80 }}>
        {/* Glowing Background Pulse */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        
        {/* Spinner */}
        <CircularProgress 
          size={80} 
          thickness={4} 
          sx={{ 
            color: 'primary.main',
            position: 'relative',
            zIndex: 2,
            filter: 'drop-shadow(0 0 8px rgba(212, 175, 55, 0.5))'
          }} 
        />
        
        {/* Center Icon */}
        <Box 
          component="img" 
          src="/favicon.svg" 
          sx={{ 
            width: 40, 
            height: 40, 
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 3
          }} 
        />
      </Box>

      <Typography 
        variant="h6" 
        className="font-tech"
        sx={{ 
          color: 'primary.main',
          letterSpacing: 2,
          textTransform: 'uppercase',
          fontSize: '0.9rem',
          textAlign: 'center'
        }}
      >
        {message}
      </Typography>
    </Box>
  );
};

export default LoadingScreen;
