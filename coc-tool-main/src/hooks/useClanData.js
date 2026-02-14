import { useState, useEffect, useCallback } from 'react';
import { apiService } from '@services/apiService';
import { CACHE_KEYS } from '@utils/constants';

/**
 * Hook to fetch and manage Clan Data
 */
export const useClanData = (clanTag) => {
  const [clan, setClan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchClan = useCallback(async (tag, forceRefresh = false) => {
    if (!tag) return;

    setLoading(true);
    setError(null);

    try {
      // Check Cache
      const cached = localStorage.getItem(`${CACHE_KEYS.CLAN}_${tag}`);
      if (!forceRefresh && cached) {
        const { data, timestamp } = JSON.parse(cached);
        // Cache valid for 30 mins
        if (Date.now() - timestamp < 30 * 60 * 1000) {
          setClan(data);
          setLoading(false);
          return;
        }
      }

      // Fetch API
      const data = await apiService.getClan(tag);
      setClan(data);
      
      localStorage.setItem(`${CACHE_KEYS.CLAN}_${tag}`, JSON.stringify({
        data,
        timestamp: Date.now()
      }));

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (clanTag) {
      fetchClan(clanTag);
    }
  }, [clanTag, fetchClan]);

  return { clan, loading, error, refresh: () => fetchClan(clanTag, true) };
};

export default useClanData;
