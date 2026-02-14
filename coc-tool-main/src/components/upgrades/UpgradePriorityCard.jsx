import React, { useState } from 'react';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import GlassCard from '@components/common/GlassCard';
import { aiService } from '@services/aiService';

const UpgradePriorityCard = ({ player }) => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!player) return;
    setLoading(true);
    const data = await aiService.analyzeUpgrades(player);
    if (data && !data.error) setResult(data);
    else setResult({ error: data?.error || 'AI unavailable' });
    setLoading(false);
  };

  return (
    <GlassCard sx={{ border: '1px solid rgba(212,175,55,0.3)', position: 'relative', overflow: 'hidden' }}>
      <Box className="sweep-highlight" />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <AutoAwesomeIcon sx={{ color: '#d4af37' }} />
        <Typography variant="subtitle2" sx={{ color: '#d4af37' }}>AI UPGRADE ADVISOR</Typography>
      </Box>

      {!result && !loading && (
        <Button variant="contained" onClick={generate} disabled={!aiService.isAvailable()} fullWidth>
          {aiService.isAvailable() ? 'Generate AI Recommendations' : 'AI Key Not Set (check .env)'}
        </Button>
      )}

      {loading && <Box sx={{ textAlign: 'center', py: 3 }}><CircularProgress size={30} sx={{ color: '#d4af37' }} /></Box>}

      {result && !result.error && (
        <Box>
          {result.priorities?.map((p, i) => (
            <Box key={i} sx={{ mb: 1.5, p: 1, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 1 }}>
              <Typography variant="body2" fontWeight="bold">{i + 1}. {p.name}</Typography>
              <Typography variant="caption" color="text.secondary">{p.reason}</Typography>
            </Box>
          ))}
          <Typography variant="body2" color="primary.main" sx={{ mt: 2 }}>{result.overallStrategy}</Typography>
          <Button size="small" onClick={generate} sx={{ mt: 1 }}>Regenerate</Button>
        </Box>
      )}
      {result?.error && <Typography variant="caption" color="error.main">{result.error}</Typography>}
    </GlassCard>
  );
};

export default UpgradePriorityCard;
