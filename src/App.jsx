import React, { useState, useEffect, useCallback } from 'react';
import { Box } from '@mui/material';
import { useRegisterSW } from 'virtual:pwa-register/react';

import { AppProvider, useAppContext } from '@context/AppContext';
import { AuthProvider, useAuth } from '@context/AuthContext';
import { ThemeProvider as CustomThemeProvider } from '@context/ThemeContext';

import SplashScreen from '@components/common/SplashScreen';
import ToastNotification from '@components/common/ToastNotification';
import ExitDialog from '@components/common/ExitDialog';
import ErrorBoundary from '@components/common/ErrorBoundary';
import BottomNav from '@components/layout/BottomNav';
import AppHeader from '@components/layout/AppHeader';
import ScreenTransition from '@components/layout/ScreenTransition';

import DashboardScreen from '@screens/DashboardScreen';
import UpgradePlannerScreen from '@screens/UpgradePlannerScreen';
import WarIntelligenceScreen from '@screens/WarIntelligenceScreen';
import ClanDashboardScreen from '@screens/ClanDashboardScreen';
import AnalyticsScreen from '@screens/AnalyticsScreen';
import SettingsScreen from '@screens/SettingsScreen';
import ModeSelectionScreen from '@screens/ModeSelectionScreen';
import LoginScreen from '@screens/LoginScreen';
import AccountSyncScreen from '@screens/AccountSyncScreen';
import BaseAnalysisScreen from '@screens/BaseAnalysisScreen';
import HeroEquipmentScreen from '@screens/HeroEquipmentScreen';
import CalculatorsScreen from '@screens/CalculatorsScreen';

const ClashApp = () => {
  const { isAuthenticated, isGuest, setupComplete, appMode } = useAuth();
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [showSplash, setShowSplash] = useState(true);
  const [exitToastOpen, setExitToastOpen] = useState(false);
  const [exitDialogOpen, setExitDialogOpen] = useState(false);
  const [lastBackPress, setLastBackPress] = useState(0);

  const { needRefresh: [needRefresh, setNeedRefresh], updateServiceWorker } = useRegisterSW({
    onRegistered(r) { console.log('SW Registered'); },
    onRegisterError(e) { console.log('SW Error', e); },
  });

  const navigateTo = useCallback((screen) => {
    const url = new URL(window.location);
    url.searchParams.set('screen', screen);
    window.history.pushState({ screen }, '', url);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  }, []);

  const handleDoubleBackExit = useCallback(() => {
    const now = Date.now();
    if (now - lastBackPress < 2000) {
      setExitDialogOpen(true);
    } else {
      setLastBackPress(now);
      setExitToastOpen(true);
      window.history.pushState({ screen: currentScreen }, '', window.location.href);
    }
  }, [lastBackPress, currentScreen]);

  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state?.screen) {
        setCurrentScreen(event.state.screen);
      } else {
        if (currentScreen === 'dashboard') handleDoubleBackExit();
        else navigateTo('dashboard');
      }
    };

    const params = new URLSearchParams(window.location.search);
    const initial = params.get('screen');
    if (initial) setCurrentScreen(initial);
    else window.history.replaceState({ screen: 'dashboard' }, '', '?screen=dashboard');

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentScreen, handleDoubleBackExit, navigateTo]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard': return <DashboardScreen navigateTo={navigateTo} />;
      case 'upgrades': return <UpgradePlannerScreen />;
      case 'war': return <WarIntelligenceScreen />;
      case 'clan': return <ClanDashboardScreen />;
      case 'analytics': return <AnalyticsScreen />;
      case 'settings': return <SettingsScreen />;
      case 'base-analysis': return <BaseAnalysisScreen />;
      case 'heroes': return <HeroEquipmentScreen />;
      case 'calculators': return <CalculatorsScreen />;
      default: return <DashboardScreen navigateTo={navigateTo} />;
    }
  };

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(t);
  }, []);

  if (showSplash) return <SplashScreen onComplete={() => setShowSplash(false)} />;

  // No mode selected yet
  if (!appMode) return <ModeSelectionScreen />;

  // Mode selected but setup not complete
  if (!setupComplete) return <LoginScreen onComplete={() => navigateTo('sync')} />;

  // Sync screen
  if (currentScreen === 'sync') return <AccountSyncScreen onComplete={() => navigateTo('dashboard')} />;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', bgcolor: 'background.default', overflow: 'hidden' }}>
      <AppHeader title={currentScreen} onMenuClick={() => navigateTo('settings')} />
      <Box component="main" sx={{ flexGrow: 1, overflowY: 'auto', overflowX: 'hidden', pb: 10 }}>
        <ScreenTransition locationKey={currentScreen}>{renderScreen()}</ScreenTransition>
      </Box>
      <BottomNav currentScreen={currentScreen} onNavigate={navigateTo} />
      <ToastNotification open={exitToastOpen} message="Press Back again to exit" onClose={() => setExitToastOpen(false)} />
      <ToastNotification open={needRefresh} message="New update available!"
        action={{ label: 'Update', onClick: () => updateServiceWorker(true) }}
        onClose={() => setNeedRefresh(false)} />
      <ExitDialog open={exitDialogOpen} onClose={() => setExitDialogOpen(false)}
        onConfirm={() => { window.close(); setExitDialogOpen(false); }} />
    </Box>
  );
};

const App = () => (
  <ErrorBoundary>
    <AppProvider>
      <CustomThemeProvider>
        <AuthProvider>
          <ClashApp />
        </AuthProvider>
      </CustomThemeProvider>
    </AppProvider>
  </ErrorBoundary>
);

export default App;
