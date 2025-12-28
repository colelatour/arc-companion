
import { Quest, Blueprint, ScrappableItem, Project } from './types';

export const INITIAL_QUESTS: Quest[] = [
  { id: '1', title: 'The First Drop', description: 'Survive your first extraction with at least 5kg of scrap.', status: 'ACTIVE', category: 'MAIN', reward: 'Basic Tech' },
  { id: '2', title: 'ARC Signal Spike', description: 'Investigate the unusual signal near the Buried City.', status: 'ACTIVE', category: 'EVENT', reward: 'Advanced Sensor' },
];

export const INITIAL_BLUEPRINTS: Blueprint[] = [
  { id: 'b1', name: 'Scavenger Rig Mk.I', rarity: 'COMMON', collected: true, ingredients: ['Steel Plate x5', 'Wiring x2'] },
  { id: 'b2', name: 'EMP Grenade', rarity: 'RARE', collected: false, ingredients: ['Battery x1', 'Electronic Parts x3'] },
  { id: 'b3', name: 'Heavy Plating', rarity: 'ELITE', collected: false, ingredients: ['Titanium x2', 'Ceramic x10'] },
];

export const RECYCLE_GUIDE: ScrappableItem[] = [
  { id: 'i1', name: 'Old World Circuitry', safeToRecycle: false, reason: 'High demand for late-game tech crafting.', craftingUse: 'Processors' },
  { id: 'i2', name: 'Bent Iron Rod', safeToRecycle: true, reason: 'Common junk, only useful for basic scrap conversion.' },
  { id: 'i3', name: 'Cracked Lens', safeToRecycle: false, reason: 'Needed for optics and scopes.', craftingUse: 'Scopes' },
  { id: 'i4', name: 'Rusted Cog', safeToRecycle: true, reason: 'Abundant and low value for crafting.' },
];

export const INITIAL_PROJECTS: Project[] = [
  { id: 'e1', name: 'Rebuild Speranza Comm-Link', location: 'Sector 4', status: 'COMPLETED', difficulty: 'LOW', progress: 100 },
  { id: 'e2', name: 'Fortify Outer Perimeter', location: 'The Perimeter', status: 'AVAILABLE', difficulty: 'HIGH', progress: 45 },
  { id: 'e3', name: 'Automate Scrap Sort', location: 'Buried City', status: 'AVAILABLE', difficulty: 'MEDIUM', progress: 12 },
];
