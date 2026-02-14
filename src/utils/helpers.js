/**
 * General Helper Functions
 */

// Format numbers (e.g., 1,200,500)
export const formatNumber = (num) => {
  if (!num) return '0';
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Short format (e.g., 1.2M, 500K)
export const formatCompactNumber = (num) => {
  return new Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(num);
};

// Format duration from seconds
export const formatDuration = (seconds) => {
  const d = Math.floor(seconds / (3600 * 24));
  const h = Math.floor((seconds % (3600 * 24)) / 3600);
  const m = Math.floor((seconds % 3600) / 60);

  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
};

// Generate Initials from Name
export const getInitials = (name) => {
  if (!name) return '??';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Fix Tag Format (Ensure it starts with #)
export const formatTag = (tag) => {
  if (!tag) return '';
  const cleanTag = tag.toUpperCase().replace(/O/g, '0'); // Fix common O vs 0 mistake
  return cleanTag.startsWith('#') ? cleanTag : `#${cleanTag}`;
};

// Sleep / Delay
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Check if data is stale
export const isStale = (timestamp, maxAgeSeconds) => {
  if (!timestamp) return true;
  return (Date.now() - timestamp) > (maxAgeSeconds * 1000);
};

// Deep copy
export const deepCopy = (obj) => JSON.parse(JSON.stringify(obj));
