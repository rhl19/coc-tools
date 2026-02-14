import React from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogContentText, 
  DialogActions, 
  Button,
  Box
} from '@mui/material';

const ExitDialog = ({ open, onClose, onConfirm }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="exit-dialog-title"
      PaperProps={{
        sx: {
          backgroundImage: 'radial-gradient(circle at top right, #2d1b69 0%, #1a0533 100%)',
        }
      }}
    >
      <DialogTitle id="exit-dialog-title" sx={{ color: 'primary.main', className: 'font-clash' }}>
        Exit App?
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: 'text.secondary' }}>
          Are you sure you want to exit Clash Intelligence Pro?
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit" sx={{ color: 'text.disabled' }}>
          Stay
        </Button>
        <Button 
          onClick={onConfirm} 
          variant="contained" 
          color="error"
          sx={{ fontWeight: 'bold' }}
        >
          Exit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ExitDialog;
