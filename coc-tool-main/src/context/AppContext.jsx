import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { storageService } from '@services/storageService';
import { apiService } from '@services/apiService';
import { CACHE_KEYS } from '@utils/constants';

const AppContext = createContext();

const initialState = {
  isLoading: false,
  error: null,
  player: null,
  clan: null,
  war: null,
  warLog: null,
  playerHistory: [],
  jsonBaseData: null,
  activeAccount: null,
  accounts: [],
  lastSync: null,
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, isLoading: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload, isLoading: false };
    case 'CLEAR_ERROR': return { ...state, error: null };
    case 'SET_PLAYER': return { ...state, player: action.payload, lastSync: Date.now(), isLoading: false, error: null };
    case 'SET_CLAN': return { ...state, clan: action.payload };
    case 'SET_WAR': return { ...state, war: action.payload };
    case 'SET_WAR_LOG': return { ...state, warLog: action.payload };
    case 'SET_PLAYER_HISTORY': return { ...state, playerHistory: action.payload };
    case 'SET_JSON_BASE': return { ...state, jsonBaseData: action.payload };
    case 'ADD_ACCOUNT': {
      const newAccounts = [...new Set([...state.accounts, action.payload])];
      localStorage.setItem('saved_accounts', JSON.stringify(newAccounts));
      return { ...state, accounts: newAccounts };
    }
    case 'REMOVE_ACCOUNT': {
      const filtered = state.accounts.filter(t => t !== action.payload);
      localStorage.setItem('saved_accounts', JSON.stringify(filtered));
      return { ...state, accounts: filtered };
    }
    case 'SWITCH_ACCOUNT': {
      localStorage.setItem('active_account_tag', action.payload);
      return { ...state, activeAccount: action.payload, player: null, clan: null, war: null };
    }
    case 'LOAD_SAVED': return { ...state, ...action.payload };
    default: return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const accounts = JSON.parse(localStorage.getItem('saved_accounts') || '[]');
    const active = localStorage.getItem('active_account_tag') || accounts[0] || null;
    dispatch({ type: 'LOAD_SAVED', payload: { accounts, activeAccount: active } });
  }, []);

  useEffect(() => {
    if (state.activeAccount) {
      fetchPlayerData(state.activeAccount);
    }
  }, [state.activeAccount]);

  const fetchPlayerData = useCallback(async (tag, force = false) => {
    if (!tag) return;
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });

    try {
      const cacheKey = `${CACHE_KEYS.PLAYER}_${tag}`;
      if (!force) {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < 600000) {
            dispatch({ type: 'SET_PLAYER', payload: data });
            if (data.clan?.tag) fetchClanData(data.clan.tag);
            loadHistory(tag);
            return;
          }
        }
      }

      const data = await apiService.getPlayer(tag);
      localStorage.setItem(cacheKey, JSON.stringify({ data, timestamp: Date.now() }));
      await storageService.savePlayerSnapshot(data);
      dispatch({ type: 'SET_PLAYER', payload: data });

      if (data.clan?.tag) fetchClanData(data.clan.tag);
      loadHistory(tag);
    } catch (err) {
      const msg = apiService.getErrorMessage(err);
      dispatch({ type: 'SET_ERROR', payload: msg });

      // Fallback to cache
      const cached = localStorage.getItem(`${CACHE_KEYS.PLAYER}_${tag}`);
      if (cached) {
        dispatch({ type: 'SET_PLAYER', payload: JSON.parse(cached).data });
      }
    }
  }, []);

  const fetchClanData = async (tag) => {
    try {
      const data = await apiService.getClan(tag);
      dispatch({ type: 'SET_CLAN', payload: data });

      try {
        const warData = await apiService.getCurrentWar(tag);
        if (warData?.state && warData.state !== 'notInWar') {
          dispatch({ type: 'SET_WAR', payload: warData });
        }
      } catch {}

      try {
        const warLog = await apiService.getWarLog(tag);
        if (warLog?.items) dispatch({ type: 'SET_WAR_LOG', payload: warLog.items });
      } catch {}
    } catch (err) {
      console.warn('Clan fetch failed:', err.message);
    }
  };

  const loadHistory = async (tag) => {
    const history = await storageService.getPlayerHistory(tag);
    dispatch({ type: 'SET_PLAYER_HISTORY', payload: history });
  };

  const addAccount = (tag) => {
    const formatted = tag.toUpperCase().startsWith('#') ? tag.toUpperCase() : `#${tag.toUpperCase()}`;
    dispatch({ type: 'ADD_ACCOUNT', payload: formatted });
    if (!state.activeAccount) dispatch({ type: 'SWITCH_ACCOUNT', payload: formatted });
  };

  const removeAccount = (tag) => {
    dispatch({ type: 'REMOVE_ACCOUNT', payload: tag });
    if (state.activeAccount === tag) {
      const remaining = state.accounts.filter(t => t !== tag);
      dispatch({ type: 'SWITCH_ACCOUNT', payload: remaining[0] || null });
    }
  };

  const switchAccount = (tag) => dispatch({ type: 'SWITCH_ACCOUNT', payload: tag });

  const setJsonBaseData = (data) => dispatch({ type: 'SET_JSON_BASE', payload: data });

  const refreshData = () => {
    if (state.activeAccount) fetchPlayerData(state.activeAccount, true);
  };

  return (
    <AppContext.Provider value={{
      state, dispatch, addAccount, removeAccount, switchAccount,
      refreshData, setJsonBaseData,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
