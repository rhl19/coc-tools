import { useState, useEffect } from 'react';

/**
 * Hook to detect online/offline status and trigger sync
 */
export const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncData();
    };
    
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncData = async () => {
    if (!navigator.onLine) return;
    
    setIsSyncing(true);
    try {
      // Logic to push any pending offline changes to server (if we had a backend)
      // For read-only API app, we might just re-fetch stale data
      console.log('App is back online. Syncing...');
      
      // Simulate sync delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      console.error("Sync failed", error);
    } finally {
      setIsSyncing(false);
    }
  };

  return { isOnline, isSyncing };
};

export default useOfflineSync;
