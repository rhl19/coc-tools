import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '@services/apiService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [apiToken, setApiToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [setupComplete, setSetupComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [appMode, setAppMode] = useState(null); // 'api' | 'json' | 'combined' | 'guest'

  useEffect(() => {
    const storedToken = localStorage.getItem('coc_api_token');
    const storedMode = localStorage.getItem('app_mode');
    const guestMode = localStorage.getItem('guest_mode') === 'true';
    const hasAccounts = JSON.parse(localStorage.getItem('saved_accounts') || '[]');

    if (storedMode) setAppMode(storedMode);

    if (storedToken) {
      setApiToken(storedToken);
      setIsAuthenticated(true);
    }

    if (guestMode) {
      setIsGuest(true);
    }

    if ((storedToken || guestMode || storedMode === 'json') && hasAccounts.length > 0) {
      setSetupComplete(true);
    }

    setLoading(false);
  }, []);

  const selectMode = (mode) => {
    setAppMode(mode);
    localStorage.setItem('app_mode', mode);

    if (mode === 'guest') {
      setIsGuest(true);
      localStorage.setItem('guest_mode', 'true');
    }
    if (mode === 'json') {
      setIsGuest(true);
      localStorage.setItem('guest_mode', 'true');
    }
  };

  const login = async (token) => {
    setLoading(true);
    try {
      if (!token || token.length < 10) {
        setLoading(false);
        return false;
      }

      localStorage.setItem('coc_api_token', token);
      const isValid = await apiService.verifyToken(token);

      if (isValid) {
        setApiToken(token);
        setIsAuthenticated(true);
        setIsGuest(false);
        localStorage.removeItem('guest_mode');
        setLoading(false);
        return true;
      } else {
        localStorage.removeItem('coc_api_token');
        setLoading(false);
        return false;
      }
    } catch {
      localStorage.removeItem('coc_api_token');
      setLoading(false);
      return false;
    }
  };

  const setTokenDirect = (token) => {
    localStorage.setItem('coc_api_token', token);
    setApiToken(token);
    setIsAuthenticated(true);
  };

  const loginAsGuest = () => {
    localStorage.setItem('guest_mode', 'true');
    setIsGuest(true);
  };

  const logout = () => {
    localStorage.removeItem('coc_api_token');
    localStorage.removeItem('guest_mode');
    localStorage.removeItem('app_mode');
    setApiToken('');
    setIsAuthenticated(false);
    setIsGuest(false);
    setAppMode(null);
    setSetupComplete(false);
  };

  const completeSetup = () => setSetupComplete(true);

  return (
    <AuthContext.Provider value={{
      apiToken, isAuthenticated, isGuest, setupComplete, loading, appMode,
      selectMode, login, loginAsGuest, logout, completeSetup, setTokenDirect,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
