import { useEffect, useState, useCallback } from 'react';

/**
 * Custom Hook for Android-style "Press back again to exit"
 */
export const useDoubleBackExit = (isRootScreen) => {
  const [showExitToast, setShowExitToast] = useState(false);
  const [lastBackPressTime, setLastBackPressTime] = useState(0);

  const handleBackPress = useCallback((event) => {
    // Only intercept if we are on the root screen (Dashboard)
    if (!isRootScreen) return;

    const currentTime = new Date().getTime();
    const timeDiff = currentTime - lastBackPressTime;

    if (timeDiff < 2000) {
      // User pressed back twice quickly -> Allow exit (or minimize app in PWA)
      // We don't prevent default here, letting browser handle close/minimize
      return; 
    } else {
      // First press -> Show Toast and prevent exit
      event.preventDefault();
      // Push state again to keep user on the page
      window.history.pushState(null, '', window.location.href);
      
      setLastBackPressTime(currentTime);
      setShowExitToast(true);
      
      // Auto hide toast
      setTimeout(() => setShowExitToast(false), 2000);
    }
  }, [isRootScreen, lastBackPressTime]);

  useEffect(() => {
    if (isRootScreen) {
      window.addEventListener('popstate', handleBackPress);
      // Push an initial state so 'back' has somewhere to go back FROM
      window.history.pushState(null, '', window.location.href);
    }
    
    return () => window.removeEventListener('popstate', handleBackPress);
  }, [isRootScreen, handleBackPress]);

  return { showExitToast };
};

export default useDoubleBackExit;
