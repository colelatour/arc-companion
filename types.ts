
export enum AppTab {
  HOME = 'HOME',
  QUESTS = 'QUESTS',
  BLUEPRINTS = 'BLUEPRINTS',
  WORKBENCHES = 'WORKBENCHES',
  PROJECTS = 'PROJECTS',
  SAFE_ITEMS = 'SAFE_ITEMS',
  RAIDER_SEARCH = 'RAIDER_SEARCH'
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  status: 'ACTIVE' | 'COMPLETED';
  category: 'MAIN' | 'SIDE' | 'EVENT';
  reward?: string;
}

export interface Blueprint {
  id: string;
  name: string;
  rarity: 'COMMON' | 'RARE' | 'ELITE' | 'LEGENDARY';
  collected: boolean;
  ingredients: string[];
}

export interface ScrappableItem {
  id: string;
  name: string;
  safeToRecycle: boolean;
  reason: string;
  craftingUse?: string;
}

export interface RaiderProfile {
  name: string;
  rank: string;
  bio: string;
  equipment: string[];
  lastSeen: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  status: 'AVAILABLE' | 'COMPLETED';
  difficulty: 'LOW' | 'MEDIUM' | 'HIGH';
  progress: number; // 0 to 100
}
