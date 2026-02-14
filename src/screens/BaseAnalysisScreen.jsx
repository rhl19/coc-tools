import React, { useRef, useState } from 'react';
import { Box, Grid, Typography, Button, TextField, Alert } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import { useAppContext } from '@context/AppContext';
import GlassCard from '@components/common/GlassCard';
import EmptyState from '@components/common/EmptyState';
import AirDefenseRating from '@components/base/AirDefenseRating';
import GroundDefenseRating from '@components/base/GroundDefenseRating';
import SplashDensity from '@components/base/SplashDensity';
import TrapCoverage from '@components/base/TrapCoverage';
import WeaknessReport from '@components/base/WeaknessReport';
import { aiService } from '@services/aiService';

const BaseAnalysisScreen = () => {
  const { state, setJsonBaseData } = useAppContext();
  const { jsonBaseData, player } = state;
  const fileRef = useRef();
  const [jsonText, setJsonText] = useState('');
  const [parseError, setParseError] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        setJsonBaseData(data);
        setParseError('');
        runAiAnalysis(data);
      } catch { setParseError('Invalid JSON file. Please check the format.'); }
    };
    reader.readAsText(file);
  };

  const handlePaste = () => {
    try {
      const data = JSON.parse(jsonText);
      setJsonBaseData(data);
      setParseError('');
      runAiAnalysis(data);
    } catch { setParseError('Invalid JSON. Please check the format and try again.'); }
  };

  const runAiAnalysis = async (data) => {
    if (!aiService.isAvailable()) return;
    setAnalyzing(true);
    const result = await aiService.analyzeBase(data, player?.townHallLevel || 15);
    if (result && !result.error) setAiAnalysis(result);
    setAnalyzing(false);
  };

  return (
    <Box sx={{ p: 2, pb: 10 }}>
      <Typography variant="h5" className="font-clash" sx={{ mb: 2 }}>Base Forensics</Typography>

      {!jsonBaseData ? (
        <GlassCard>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>Upload Village Data</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Export your base layout JSON from a layout tool and upload or paste it here for detailed analysis.
          </Typography>

          <input type="file" accept=".json,.txt" ref={fileRef} hidden onChange={handleFileUpload} />
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <Button variant="contained" startIcon={<UploadFileIcon />} onClick={() => fileRef.current?.click()}>
              Upload File
            </Button>
          </Box>

          <Typography variant="subtitle2" sx={{ mb: 1 }}>Or Paste JSON</Typography>
          <TextField multiline rows={6} fullWidth value={jsonText} onChange={(e) => setJsonText(e.target.value)}
            placeholder='{"buildings": [...], "traps": [...]}' variant="outlined"
            InputProps={{ style: { color: '#fff', fontFamily: 'monospace', fontSize: '0.8rem' } }} />
          <Button variant="outlined" sx={{ mt: 2 }} startIcon={<ContentPasteIcon />}
            onClick={handlePaste} disabled={!jsonText} fullWidth>
            Parse & Analyze
          </Button>
          {parseError && <Alert severity="error" sx={{ mt: 2 }}>{parseError}</Alert>}
        </GlassCard>
      ) : (
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Alert severity="success" sx={{ mb: 1 }}>
              JSON data loaded! {analyzing ? 'AI is analyzing...' : ''}
            </Alert>
            <Button size="small" onClick={() => setJsonBaseData(null)}>Upload Different Data</Button>
          </Grid>
          <Grid item xs={12}><WeaknessReport data={jsonBaseData} aiAnalysis={aiAnalysis} /></Grid>
          <Grid item xs={12} sm={6}><AirDefenseRating data={jsonBaseData} aiAnalysis={aiAnalysis} /></Grid>
          <Grid item xs={12} sm={6}><GroundDefenseRating data={jsonBaseData} aiAnalysis={aiAnalysis} /></Grid>
          <Grid item xs={12} sm={6}><SplashDensity data={jsonBaseData} /></Grid>
          <Grid item xs={12} sm={6}><TrapCoverage data={jsonBaseData} /></Grid>
        </Grid>
      )}
    </Box>
  );
};

export default BaseAnalysisScreen;
