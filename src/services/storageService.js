import { openDB } from 'idb';

const DB_NAME = 'clash-intel-db';
const DB_VERSION = 1;

/**
 * Initialize IndexedDB
 */
const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Store player snapshots
      if (!db.objectStoreNames.contains('playerSnapshots')) {
        db.createObjectStore('playerSnapshots', { keyPath: 'id', autoIncrement: true });
      }
      // Store war history
      if (!db.objectStoreNames.contains('warHistory')) {
        db.createObjectStore('warHistory', { keyPath: 'warId' });
      }
      // Store AI insights cache
      if (!db.objectStoreNames.contains('aiInsights')) {
        db.createObjectStore('aiInsights', { keyPath: 'key' });
      }
      // Store JSON Base layouts
      if (!db.objectStoreNames.contains('baseLayouts')) {
        db.createObjectStore('baseLayouts', { keyPath: 'id', autoIncrement: true });
      }
    },
  });
};

export const storageService = {
  /**
   * Save Player Snapshot for historical tracking
   */
  savePlayerSnapshot: async (playerData) => {
    const db = await initDB();
    const snapshot = {
      tag: playerData.tag,
      date: new Date().toISOString(),
      trophies: playerData.trophies,
      thLevel: playerData.townHallLevel,
      data: playerData
    };
    return db.add('playerSnapshots', snapshot);
  },

  /**
   * Get History for a Player
   */
  getPlayerHistory: async (playerTag) => {
    const db = await initDB();
    const all = await db.getAll('playerSnapshots');
    return all.filter(s => s.tag === playerTag).sort((a, b) => new Date(a.date) - new Date(b.date));
  },

  /**
   * Cache AI Result
   */
  cacheAIResult: async (key, result) => {
    const db = await initDB();
    return db.put('aiInsights', { key, result, timestamp: Date.now() });
  },

  /**
   * Get Cached AI Result
   */
  getCachedAIResult: async (key) => {
    const db = await initDB();
    const entry = await db.get('aiInsights', key);
    // Cache valid for 24 hours
    if (entry && (Date.now() - entry.timestamp < 86400000)) {
      return entry.result;
    }
    return null;
  },

  /**
   * Clear all data
   */
  clearAll: async () => {
    const db = await initDB();
    await db.clear('playerSnapshots');
    await db.clear('warHistory');
    await db.clear('aiInsights');
    await db.clear('baseLayouts');
  }
};

export default storageService;
