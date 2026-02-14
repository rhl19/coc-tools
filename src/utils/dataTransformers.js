/**
 * Transformers to normalize data between API and Local JSON formats
 */

// Normalize API Player Object
export const normalizePlayer = (apiData) => {
  if (!apiData) return null;

  return {
    tag: apiData.tag,
    name: apiData.name,
    townHallLevel: apiData.townHallLevel,
    townHallWeaponLevel: apiData.townHallWeaponLevel || 0,
    expLevel: apiData.expLevel,
    trophies: apiData.trophies,
    bestTrophies: apiData.bestTrophies,
    warStars: apiData.warStars,
    attackWins: apiData.attackWins,
    defenseWins: apiData.defenseWins,
    clan: apiData.clan ? {
      tag: apiData.clan.tag,
      name: apiData.clan.name,
      badge: apiData.clan.badgeUrls?.medium
    } : null,
    league: apiData.league ? {
      name: apiData.league.name,
      icon: apiData.league.iconUrls?.medium
    } : null,
    heroes: apiData.heroes || [],
    spells: apiData.spells || [],
    troops: apiData.troops || [],
    equipment: apiData.heroEquipment || [], // New Equipment API field
    labels: apiData.labels || [],
    lastUpdated: Date.now()
  };
};

// Normalize Clan Member List for Leaderboards
export const normalizeClanMembers = (members) => {
  return members.map(m => ({
    tag: m.tag,
    name: m.name,
    role: m.role,
    donations: m.donations,
    received: m.donationsReceived,
    trophies: m.trophies,
    league: m.league?.name || 'Unranked',
    ratio: m.donationsReceived > 0 ? (m.donations / m.donationsReceived).toFixed(2) : m.donations
  }));
};
