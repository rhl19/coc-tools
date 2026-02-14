/**
 * Notification Service
 * Handles local browser notifications for PWA
 */

export const notificationService = {
  /**
   * Request Permission
   */
  requestPermission: async () => {
    if (!('Notification' in window)) {
      console.log('This browser does not support desktop notification');
      return false;
    }
    
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  },

  /**
   * Send Notification
   */
  send: (title, body, icon = '/icon-192x192.svg') => {
    if (Notification.permission === 'granted') {
      try {
        // Try Service Worker registration first (needed for Android PWA)
        navigator.serviceWorker.ready.then((registration) => {
          registration.showNotification(title, {
            body,
            icon,
            badge: '/favicon.svg',
            vibrate: [200, 100, 200],
            tag: 'clash-intel-notification'
          });
        });
      } catch (e) {
        // Fallback to simple notification API
        new Notification(title, {
          body,
          icon
        });
      }
    }
  },

  /**
   * Schedule Upgrade Reminder (Mock implementation using setTimeout)
   * Real implementation would use Push API from backend or background sync
   */
  scheduleUpgradeReminder: (buildingName, durationSeconds) => {
    // Convert to milliseconds
    const time = durationSeconds * 1000;
    
    // Only if it's a short timer for this session (demo purposes)
    if (time < 3600000) { // < 1 hour
      setTimeout(() => {
        notificationService.send(
          'Upgrade Complete!', 
          `${buildingName} has finished upgrading.`
        );
      }, time);
    }
    // For longer timers, we would ideally save to IndexedDB and check on app load
    // or use Push Notifications.
  }
};

export default notificationService;
