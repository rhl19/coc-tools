/**
 * Clash of Clans API Service
 * Handles real API calls through proxy
 */

const getBaseUrl = () => {
  const custom = localStorage.getItem('custom_proxy_url');
  if (custom) return custom;
  if (import.meta.env.DEV) return '/api/coc';
  return import.meta.env.VITE_COC_API_BASE_URL || '/api/coc';
};

const getToken = () => {
  return localStorage.getItem('coc_api_token') || import.meta.env.VITE_COC_API_TOKEN || '';
};

const encodeTag = (tag) => {
  if (!tag) return '';
  const clean = tag.startsWith('#') ? tag : `#${tag}`;
  return encodeURIComponent(clean);
};

let requestCount = 0;
let lastResetTime = Date.now();
const RATE_LIMIT = parseInt(import.meta.env.VITE_API_RATE_LIMIT || '30');

const checkRateLimit = () => {
  const now = Date.now();
  if (now - lastResetTime > 60000) {
    requestCount = 0;
    lastResetTime = now;
  }
  if (requestCount >= RATE_LIMIT) {
    throw new Error('Rate limit reached. Please wait a moment before trying again.');
  }
  requestCount++;
};

const fetchAPI = async (endpoint) => {
  const token = getToken();
  if (!token) {
    throw new Error('NO_TOKEN');
  }

  checkRateLimit();

  const baseUrl = getBaseUrl();
  const url = `${baseUrl}${endpoint}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    });

    if (response.status === 403) {
      throw new Error('ACCESS_DENIED');
    }
    if (response.status === 404) {
      throw new Error('NOT_FOUND');
    }
    if (response.status === 429) {
      throw new Error('RATE_LIMITED');
    }
    if (response.status === 503) {
      throw new Error('API_MAINTENANCE');
    }
    if (!response.ok) {
      throw new Error(`API_ERROR_${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.message.startsWith('API_') || error.message === 'NO_TOKEN' ||
        error.message === 'ACCESS_DENIED' || error.message === 'NOT_FOUND' ||
        error.message === 'RATE_LIMITED' || error.message === 'API_MAINTENANCE') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
};

export const apiService = {
  getPlayer: async (playerTag) => {
    return fetchAPI(`/players/${encodeTag(playerTag)}`);
  },

  getClan: async (clanTag) => {
    return fetchAPI(`/clans/${encodeTag(clanTag)}`);
  },

  getClanMembers: async (clanTag) => {
    return fetchAPI(`/clans/${encodeTag(clanTag)}/members`);
  },

  getCurrentWar: async (clanTag) => {
    return fetchAPI(`/clans/${encodeTag(clanTag)}/currentwar`);
  },

  getWarLog: async (clanTag) => {
    return fetchAPI(`/clans/${encodeTag(clanTag)}/warlog`);
  },

  getCWLGroup: async (clanTag) => {
    return fetchAPI(`/clans/${encodeTag(clanTag)}/currentwar/leaguegroup`);
  },

  getLeagues: async () => {
    return fetchAPI('/leagues');
  },

  getLocations: async () => {
    return fetchAPI('/locations');
  },

  verifyToken: async (token) => {
    try {
      const baseUrl = getBaseUrl();
      const response = await fetch(`${baseUrl}/locations?limit=1`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
      });
      return response.ok;
    } catch {
      return false;
    }
  },

  getErrorMessage: (error) => {
    switch (error.message) {
      case 'NO_TOKEN': return 'API Token not set. Go to Settings → Add API Token.';
      case 'ACCESS_DENIED': return 'Access denied. Your API token may be invalid or IP-restricted.';
      case 'NOT_FOUND': return 'Player/Clan not found. Check the tag and try again.';
      case 'RATE_LIMITED': return 'Too many requests. Wait a moment and try again.';
      case 'API_MAINTENANCE': return 'Clash of Clans API is under maintenance.';
      case 'NETWORK_ERROR': return 'Network error. Check your internet connection.';
      default: return error.message || 'An unknown error occurred.';
    }
  },
};

export default apiService;
