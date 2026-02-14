import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box 
          sx={{ 
            height: '100dvh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            p: 3,
            bgcolor: 'background.default'
          }}
        >
          <Paper 
            elevation={10}
            sx={{ 
              p: 4, 
              textAlign: 'center', 
              maxWidth: 400,
              border: '1px solid rgba(255,0,0,0.2)'
            }}
          >
            <WarningAmberIcon color="error" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" gutterBottom color="error" className="font-clash">
              System Failure
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              The strategy engine encountered a critical error.
            </Typography>
            
            <Box sx={{ bgcolor: 'rgba(0,0,0,0.2)', p: 1, borderRadius: 1, mb: 3, fontSize: '0.75rem', fontFamily: 'monospace', textAlign: 'left' }}>
              {this.state.error?.toString()}
            </Box>

            <Button variant="contained" color="primary" onClick={this.handleReset}>
              Reload App
            </Button>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
