import { useEffect, useState, useCallback } from 'react';

/**
 * Custom Hook to handle PWA-style navigation
 * Mimics native app stack behavior with window.history
 */
export const useNavigation = (initialScreen = 'dashboard') => {
  const [currentScreen, setCurrentScreen] = useState(initialScreen);
  const [params, setParams] = useState({});

  // Push new screen to history stack
  const navigate = useCallback((screenName, screenParams = {}) => {
    const url = new URL(window.location);
    url.searchParams.set('screen', screenName);
    
    // Add params to URL query string for shareability
    Object.keys(screenParams).forEach(key => {
      url.searchParams.set(key, screenParams[key]);
    });

    window.history.pushState({ screen: screenName, ...screenParams }, '', url);
    setCurrentScreen(screenName);
    setParams(screenParams);
    
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Replace current screen (no history push)
  const replace = useCallback((screenName, screenParams = {}) => {
    const url = new URL(window.location);
    url.searchParams.set('screen', screenName);
    
    window.history.replaceState({ screen: screenName, ...screenParams }, '', url);
    setCurrentScreen(screenName);
    setParams(screenParams);
  }, []);

  // Go back
  const goBack = useCallback(() => {
    window.history.back();
  }, []);

  // Sync state with browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state?.screen) {
        setCurrentScreen(event.state.screen);
        setParams(event.state);
      } else {
        // Fallback if state is null (e.g. initial load)
        const urlParams = new URLSearchParams(window.location.search);
        const screen = urlParams.get('screen') || 'dashboard';
        setCurrentScreen(screen);
        
        const newParams = {};
        for(const [key, value] of urlParams.entries()) {
          if(key !== 'screen') newParams[key] = value;
        }
        setParams(newParams);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { currentScreen, params, navigate, replace, goBack };
};

export default useNavigation;
