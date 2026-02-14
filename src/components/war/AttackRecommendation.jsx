import React, { useState } from 'react';
import { Box, Typography, Button, TextField, CircularProgress, Chip } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import GlassCard from '@components/common/GlassCard';
import { aiService } from '@services/aiService';

const AttackRecommendation = ({ player }) => {
  const [enemyTH, setEnemyTH] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!player || !enemyTH) return;
    setLoading(true);
    const data = await aiService.generateWarStrategy(player, parseInt(enemyTH));
    if (data && !data.error) setResult(data);
    setLoading(false);
  };

  return (
    <GlassCard sx={{ border: '1px solid rgba(212,175,55,0.3)' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <AutoFixHighIcon sx={{ color: '#d4af37' }} />
        <Typography variant="subtitle2" color="primary">AI Attack Strategy</Typography>
      </Box>

      {!result && !loading && (
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
          <TextField label="Enemy TH Level" type="number" size="small" value={enemyTH}
            onChange={(e) => setEnemyTH(e.target.value)} sx={{ width: 150 }}
            InputProps={{ style: { color: '#fff' }, inputProps: { min: 7, max: 16 } }} />
          <Button variant="contained" onClick={generate}
            disabled={!aiService.isAvailable() || !enemyTH}>Generate</Button>
        </Box>
      )}

      {loading && <Box sx={{ textAlign: 'center', py: 3 }}><CircularProgress size={30} sx={{ color: '#d4af37' }} /></Box>}

      {result && (
        <Box>
          <Typography variant="h6" fontWeight="bold">{result.strategyName}</Typography>
          <Box sx={{ display: 'flex', gap: 1, my: 1 }}>
            <Chip label={result.difficulty} size="small" color="warning" variant="outlined" />
            <Chip label={`${result.estimatedStars}⭐`} size="small" color="primary" />
          </Box>
          <Typography variant="subtitle2" sx={{ mt: 1, mb: 0.5 }}>Army:</Typography>
          <Typography variant="caption" color="text.secondary">
            {result.armyComposition?.map(a => `${a.count}x ${a.unit}`).join(', ')}
          </Typography>
          <Typography variant="subtitle2" sx={{ mt: 1, mb: 0.5 }}>Steps:</Typography>
          {result.deploymentSteps?.map((s, i) => (
            <Typography key={i} variant="caption" color="text.secondary" display="block">{i + 1}. {s}</Typography>
          ))}
          <Button size="small" onClick={() => setResult(null)} sx={{ mt: 2 }}>Try Again</Button>
        </Box>
      )}
    </GlassCard>
  );
};

export default AttackRecommendation;
