import React, { useState } from 'react';
import { Box, Typography, TextField, Grid, Button, Paper } from '@mui/material';
import CalculateIcon from '@mui/icons-material/Calculate';
import GlassCard from '@components/common/GlassCard';
import { formatCompactNumber } from '@utils/helpers';

const UpgradeCostCalc = () => {
  const [level, setLevel] = useState(1);
  const [count, setCount] = useState(1);
  const [result, setResult] = useState(null);

  // Mock cost formula (exponential growth approximation)
  const calculate = () => {
    const baseCost = 50000;
    const cost = baseCost * Math.pow(1.5, level) * count;
    setResult(cost);
  };

  return (
    <GlassCard>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <CalculateIcon color="primary" />
        <Typography variant="subtitle2">Upgrade Cost Estimator</Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={6}>
          <TextField
            label="Target Level"
            type="number"
            size="small"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            fullWidth
            variant="outlined"
            InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
            InputProps={{ style: { color: '#fff' } }}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Quantity"
            type="number"
            size="small"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            fullWidth
            variant="outlined"
            InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
            InputProps={{ style: { color: '#fff' } }}
          />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" fullWidth onClick={calculate}>
            Calculate
          </Button>
        </Grid>
      </Grid>

      {result !== null && (
        <Paper sx={{ mt: 2, p: 2, bgcolor: 'rgba(212, 175, 55, 0.1)', border: '1px solid #d4af37' }}>
          <Typography variant="caption" display="block" color="text.secondary">Estimated Cost</Typography>
          <Typography variant="h5" color="primary.main" fontWeight="bold">
            {formatCompactNumber(result)} Gold/Elixir
          </Typography>
        </Paper>
      )}
    </GlassCard>
  );
};

export default UpgradeCostCalc;
