import { HERO_MAX_LEVELS, TROOP_CATEGORIES } from './clashData';

export const calculateRushScore = (player) => {
  if (!player?.townHallLevel) return 0;
  const th = player.townHallLevel;
  let totalRatio = 0;
  let count = 0;

  // Heroes
  if (player.heroes) {
    const heroMaxes = HERO_MAX_LEVELS[th] || {};
    player.heroes.filter(h => h.village === 'home').forEach(hero => {
      const max = heroMaxes[hero.name] || hero.maxLevel;
      if (max > 0) {
        totalRatio += hero.level / max;
        count++;
      }
    });
  }

  // Troops
  if (player.troops) {
    player.troops.filter(t => t.village === 'home').forEach(troop => {
      if (troop.maxLevel > 0) {
        totalRatio += troop.level / troop.maxLevel;
        count++;
      }
    });
  }

  // Spells
  if (player.spells) {
    player.spells.filter(s => s.village === 'home').forEach(spell => {
      if (spell.maxLevel > 0) {
        totalRatio += spell.level / spell.maxLevel;
        count++;
      }
    });
  }

  if (count === 0) return 100;
  return Math.min(100, Math.max(0, Math.round((totalRatio / count) * 100)));
};

export const estimateWarWeight = (player) => {
  if (!player) return 0;
  let weight = (player.townHallLevel || 1) * 1000;
  if (player.heroes) {
    player.heroes.filter(h => h.village === 'home').forEach(h => { weight += h.level * 50; });
  }
  if (player.troops) {
    player.troops.filter(t => t.village === 'home').forEach(t => { weight += t.level * 10; });
  }
  return weight;
};

export const calculateWarReadiness = (player) => {
  if (!player) return { offense: 0, defense: 0, heroes: 0, total: 0 };
  const th = player.townHallLevel;
  const heroMaxes = HERO_MAX_LEVELS[th] || {};

  let heroScore = 0, heroCount = 0;
  (player.heroes || []).filter(h => h.village === 'home').forEach(h => {
    const max = heroMaxes[h.name] || h.maxLevel;
    heroScore += max > 0 ? (h.level / max) * 100 : 0;
    heroCount++;
  });

  let troopScore = 0, troopCount = 0;
  (player.troops || []).filter(t => t.village === 'home' && t.maxLevel > 0).forEach(t => {
    troopScore += (t.level / t.maxLevel) * 100;
    troopCount++;
  });

  let spellScore = 0, spellCount = 0;
  (player.spells || []).filter(s => s.village === 'home' && s.maxLevel > 0).forEach(s => {
    spellScore += (s.level / s.maxLevel) * 100;
    spellCount++;
  });

  const offense = troopCount > 0 ? Math.round((troopScore + spellScore) / (troopCount + spellCount)) : 0;
  const heroes = heroCount > 0 ? Math.round(heroScore / heroCount) : 0;
  const defense = Math.round(calculateRushScore(player) * 0.8);
  const total = Math.round((offense + defense + heroes) / 3);

  return { offense, defense, heroes, total };
};

export const getOffensiveCapabilities = (player) => {
  if (!player?.troops) return [];
  const troops = player.troops.filter(t => t.village === 'home' && t.maxLevel > 0);
  const categories = { Air: 0, Ground: 0, Siege: 0, Spells: 0, Heroes: 0 };
  const counts = { Air: 0, Ground: 0, Siege: 0, Spells: 0, Heroes: 0 };

  troops.forEach(t => {
    const ratio = (t.level / t.maxLevel) * 100;
    if (TROOP_CATEGORIES.air.includes(t.name)) { categories.Air += ratio; counts.Air++; }
    else if (TROOP_CATEGORIES.siege.includes(t.name)) { categories.Siege += ratio; counts.Siege++; }
    else { categories.Ground += ratio; counts.Ground++; }
  });

  (player.spells || []).filter(s => s.village === 'home' && s.maxLevel > 0).forEach(s => {
    categories.Spells += (s.level / s.maxLevel) * 100;
    counts.Spells++;
  });

  (player.heroes || []).filter(h => h.village === 'home').forEach(h => {
    categories.Heroes += h.maxLevel > 0 ? (h.level / h.maxLevel) * 100 : 0;
    counts.Heroes++;
  });

  return Object.keys(categories).map(key => ({
    subject: key,
    A: counts[key] > 0 ? Math.round(categories[key] / counts[key]) : 0,
    fullMark: 100,
  }));
};

export const getNotMaxedItems = (player) => {
  if (!player) return { heroes: [], troops: [], spells: [] };

  const heroes = (player.heroes || [])
    .filter(h => h.village === 'home' && h.level < h.maxLevel)
    .map(h => ({ ...h, remaining: h.maxLevel - h.level }))
    .sort((a, b) => a.level / a.maxLevel - b.level / b.maxLevel);

  const troops = (player.troops || [])
    .filter(t => t.village === 'home' && t.level < t.maxLevel)
    .map(t => ({ ...t, remaining: t.maxLevel - t.level }))
    .sort((a, b) => a.level / a.maxLevel - b.level / b.maxLevel);

  const spells = (player.spells || [])
    .filter(s => s.village === 'home' && s.level < s.maxLevel)
    .map(s => ({ ...s, remaining: s.maxLevel - s.level }))
    .sort((a, b) => a.level / a.maxLevel - b.level / b.maxLevel);

  return { heroes, troops, spells };
};

export const getMaxProgress = (player) => {
  if (!player) return { total: 0, maxed: 0, percent: 0 };

  let total = 0, maxed = 0;
  ['heroes', 'troops', 'spells'].forEach(key => {
    (player[key] || []).filter(i => i.village === 'home' && i.maxLevel > 0).forEach(item => {
      total++;
      if (item.level >= item.maxLevel) maxed++;
    });
  });

  return { total, maxed, percent: total > 0 ? Math.round((maxed / total) * 100) : 0 };
};
