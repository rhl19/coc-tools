/**
 * Validation Utilities
 */

// Validate Player Tag format
export const isValidTag = (tag) => {
  const regex = /^#[PYLQGRJCUV0289]+$/;
  return regex.test(tag.toUpperCase().replace(/O/g, '0'));
};

// Validate JSON Village Data (sanity check)
export const isValidVillageJson = (json) => {
  if (!json || typeof json !== 'object') return false;
  // Basic structural check
  const hasBuildings = Array.isArray(json.buildings) || Array.isArray(json.building_data);
  const hasTH = json.townHallLevel || (json.buildings && json.buildings.some(b => b.id === 'TOWN_HALL'));
  
  return hasBuildings && hasTH;
};

// Validate API Token format (Basic length check)
export const isValidApiToken = (token) => {
  return token && token.length > 20;
};
