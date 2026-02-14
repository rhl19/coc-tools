/**
 * Global Constants
 */

export const APP_NAME = 'Clash Intelligence Pro';
export const VERSION = '1.0.0';

export const TOWN_HALL_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

export const RESOURCE_TYPES = {
  GOLD: 'Gold',
  ELIXIR: 'Elixir',
  DARK_ELIXIR: 'Dark Elixir',
  GEMS: 'Gems',
};

export const LEAGUES = {
  UNRANKED: 29000000,
  BRONZE: 29000001,
  SILVER: 29000002,
  GOLD: 29000003,
  CRYSTAL: 29000004,
  MASTER: 29000005,
  CHAMPION: 29000006,
  TITAN: 29000007,
  LEGEND: 29000008,
};

export const WAR_STATES = {
  PREPARATION: 'preparation',
  IN_WAR: 'inWar',
  WAR_ENDED: 'warEnded',
  NOT_IN_WAR: 'notInWar',
};

export const HERO_NAMES = [
  'Barbarian King',
  'Archer Queen',
  'Grand Warden',
  'Royal Champion',
  'Battle Machine',
  'Battle Copter'
];

export const PET_NAMES = [
  'L.A.S.S.I',
  'Electro Owl',
  'Mighty Yak',
  'Unicorn',
  'Frosty',
  'Diggy',
  'Poison Lizard',
  'Phoenix',
  'Spirit Fox'
];

export const CACHE_KEYS = {
  PLAYER: 'clash_player_data',
  CLAN: 'clash_clan_data',
  WAR: 'clash_war_data',
  SETTINGS: 'clash_settings',
  THEME_MODE: 'clash_theme_mode',
};

export const AI_PROMPTS = {
  UPGRADE_ADVICE: 'Suggest the best upgrade order for my base.',
  WAR_STRATEGY: 'Analyze this enemy base and suggest an army.',
};
