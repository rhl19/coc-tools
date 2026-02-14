/**
 * Real Clash of Clans Data Tables
 * Hero, Troop, Spell max levels per Town Hall
 * Upgrade costs and times
 */

export const HERO_MAX_LEVELS = {
  1: {}, 2: {}, 3: {}, 4: {}, 5: {}, 6: {},
  7: { 'Barbarian King': 5 },
  8: { 'Barbarian King': 10 },
  9: { 'Barbarian King': 30, 'Archer Queen': 30 },
  10: { 'Barbarian King': 40, 'Archer Queen': 40 },
  11: { 'Barbarian King': 50, 'Archer Queen': 50, 'Grand Warden': 20 },
  12: { 'Barbarian King': 65, 'Archer Queen': 65, 'Grand Warden': 40 },
  13: { 'Barbarian King': 75, 'Archer Queen': 75, 'Grand Warden': 50, 'Royal Champion': 25 },
  14: { 'Barbarian King': 80, 'Archer Queen': 80, 'Grand Warden': 55, 'Royal Champion': 30 },
  15: { 'Barbarian King': 90, 'Archer Queen': 90, 'Grand Warden': 65, 'Royal Champion': 40 },
  16: { 'Barbarian King': 95, 'Archer Queen': 95, 'Grand Warden': 70, 'Royal Champion': 45 },
};

export const HERO_UPGRADE_COSTS = {
  'Barbarian King': { resource: 'Dark Elixir', baseCost: 10000, costMultiplier: 1.12, baseTime: 43200 },
  'Archer Queen': { resource: 'Dark Elixir', baseCost: 12000, costMultiplier: 1.12, baseTime: 43200 },
  'Grand Warden': { resource: 'Elixir', baseCost: 3000000, costMultiplier: 1.1, baseTime: 43200 },
  'Royal Champion': { resource: 'Dark Elixir', baseCost: 15000, costMultiplier: 1.1, baseTime: 43200 },
};

export const TROOP_CATEGORIES = {
  air: ['Dragon', 'Balloon', 'Baby Dragon', 'Electro Dragon', 'Minion', 'Lava Hound', 'Healer', 'Electro Titan'],
  ground: ['Barbarian', 'Archer', 'Giant', 'Goblin', 'Wall Breaker', 'Wizard', 'P.E.K.K.A', 'Hog Rider', 'Miner', 'Valkyrie', 'Bowler', 'Witch', 'Golem', 'Yeti', 'Super Witch'],
  siege: ['Wall Wrecker', 'Battle Blimp', 'Stone Slammer', 'Siege Barracks', 'Log Launcher', 'Flame Flinger', 'Battle Drill'],
};

export const PET_DATA = {
  'L.A.S.S.I': { unlock: 14, maxLevel: 10, bestWith: 'Royal Champion' },
  'Electro Owl': { unlock: 14, maxLevel: 10, bestWith: 'Grand Warden' },
  'Mighty Yak': { unlock: 14, maxLevel: 10, bestWith: 'Barbarian King' },
  'Unicorn': { unlock: 14, maxLevel: 10, bestWith: 'Archer Queen' },
  'Frosty': { unlock: 15, maxLevel: 10, bestWith: 'Royal Champion' },
  'Diggy': { unlock: 15, maxLevel: 10, bestWith: 'Barbarian King' },
  'Poison Lizard': { unlock: 15, maxLevel: 10, bestWith: 'Archer Queen' },
  'Phoenix': { unlock: 15, maxLevel: 10, bestWith: 'Grand Warden' },
  'Spirit Fox': { unlock: 16, maxLevel: 10, bestWith: 'Royal Champion' },
};

export const EQUIPMENT_DATA = {
  'Barbarian Puppet': { hero: 'Barbarian King', rarity: 'Common' },
  'Rage Vial': { hero: 'Barbarian King', rarity: 'Common' },
  'Earthquake Boots': { hero: 'Barbarian King', rarity: 'Common' },
  'Vampstache': { hero: 'Barbarian King', rarity: 'Epic' },
  'Giant Gauntlet': { hero: 'Barbarian King', rarity: 'Epic' },
  'Spiky Ball': { hero: 'Barbarian King', rarity: 'Epic' },
  'Archer Puppet': { hero: 'Archer Queen', rarity: 'Common' },
  'Invisibility Vial': { hero: 'Archer Queen', rarity: 'Common' },
  'Giant Arrow': { hero: 'Archer Queen', rarity: 'Common' },
  'Healer Puppet': { hero: 'Archer Queen', rarity: 'Epic' },
  'Frozen Arrow': { hero: 'Archer Queen', rarity: 'Epic' },
  'Magic Mirror': { hero: 'Archer Queen', rarity: 'Epic' },
  'Eternal Tome': { hero: 'Grand Warden', rarity: 'Common' },
  'Life Gem': { hero: 'Grand Warden', rarity: 'Common' },
  'Rage Gem': { hero: 'Grand Warden', rarity: 'Common' },
  'Healing Tome': { hero: 'Grand Warden', rarity: 'Epic' },
  'Fireball': { hero: 'Grand Warden', rarity: 'Epic' },
  'Lavaloon Puppet': { hero: 'Grand Warden', rarity: 'Epic' },
  'Royal Gem': { hero: 'Royal Champion', rarity: 'Common' },
  'Seeking Shield': { hero: 'Royal Champion', rarity: 'Common' },
  'Hog Rider Puppet': { hero: 'Royal Champion', rarity: 'Common' },
  'Haste Vial': { hero: 'Royal Champion', rarity: 'Epic' },
  'Rocket Spear': { hero: 'Royal Champion', rarity: 'Epic' },
};

export const LEAGUE_DATA = [
  { name: 'Unranked', min: 0, max: 399 },
  { name: 'Bronze III', min: 400, max: 499 },
  { name: 'Bronze II', min: 500, max: 599 },
  { name: 'Bronze I', min: 600, max: 799 },
  { name: 'Silver III', min: 800, max: 999 },
  { name: 'Silver II', min: 1000, max: 1199 },
  { name: 'Silver I', min: 1200, max: 1399 },
  { name: 'Gold III', min: 1400, max: 1599 },
  { name: 'Gold II', min: 1600, max: 1799 },
  { name: 'Gold I', min: 1800, max: 1999 },
  { name: 'Crystal III', min: 2000, max: 2199 },
  { name: 'Crystal II', min: 2200, max: 2399 },
  { name: 'Crystal I', min: 2400, max: 2599 },
  { name: 'Master III', min: 2600, max: 2799 },
  { name: 'Master II', min: 2800, max: 2999 },
  { name: 'Master I', min: 3000, max: 3199 },
  { name: 'Champion III', min: 3200, max: 3499 },
  { name: 'Champion II', min: 3500, max: 3799 },
  { name: 'Champion I', min: 3800, max: 4099 },
  { name: 'Titan III', min: 4100, max: 4399 },
  { name: 'Titan II', min: 4400, max: 4699 },
  { name: 'Titan I', min: 4700, max: 4999 },
  { name: 'Legend League', min: 5000, max: 99999 },
];

export const getNextLeague = (trophies) => {
  for (let i = 0; i < LEAGUE_DATA.length; i++) {
    if (trophies < LEAGUE_DATA[i].max) {
      return i < LEAGUE_DATA.length - 1 ? LEAGUE_DATA[i + 1] : LEAGUE_DATA[i];
    }
  }
  return LEAGUE_DATA[LEAGUE_DATA.length - 1];
};

export const getCurrentLeague = (trophies) => {
  for (let i = LEAGUE_DATA.length - 1; i >= 0; i--) {
    if (trophies >= LEAGUE_DATA[i].min) return LEAGUE_DATA[i];
  }
  return LEAGUE_DATA[0];
};
