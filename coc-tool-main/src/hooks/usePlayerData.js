import { useState, useEffect, useCallback } from 'react';
import { apiService } from '@services/apiService';
import { storageService } from '@services/storageService';
import { CACHE_KEYS } from '@utils/constants';

/**
 * Hook to fetch and manage Player Data
 */
export const usePlayerData = (playerTag) => {
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPlayer = useCallback(async (tag, forceRefresh = false) => {
    if (!tag) return;

    setLoading(true);
    setError(null);

    try {
      // Check Cache First (unless forced)
      const cached = localStorage.getItem(`${CACHE_KEYS.PLAYER}_${tag}`);
      if (!forceRefresh && cached) {
        const { data, timestamp } = JSON.parse(cached);
        // Cache valid for 15 mins
        if (Date.now() - timestamp < 15 * 60 * 1000) {
          setPlayer(data);
          setLoading(false);
          return;
        }
      }

      // Fetch from API
      const data = await apiService.getPlayer(tag);
      
      // Save to State
      setPlayer(data);
      
      // Save to Cache
      localStorage.setItem(`${CACHE_KEYS.PLAYER}_${tag}`, JSON.stringify({
        data,
        timestamp: Date.now()
      }));

      // Save History Snapshot
      await storageService.savePlayerSnapshot(data);

    } catch (err) {
      console.error("Failed to fetch player:", err);
      setError(err.message || "Failed to load player data");
      
      // Fallback to stale cache if available
      const cached = localStorage.getItem(`${CACHE_KEYS.PLAYER}_${tag}`);
      if (cached) {
        setPlayer(JSON.parse(cached).data);
        // Toast could be triggered here: "Showing cached data"
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (playerTag) {
      fetchPlayer(playerTag);
    }
  }, [playerTag, fetchPlayer]);

  return { player, loading, error, refresh: () => fetchPlayer(playerTag, true) };
};

export default usePlayerData;
