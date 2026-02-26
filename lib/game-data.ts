import type { Action, Enemy, ActionCategory } from '@/types';

export const ACTIONS: Action[] = [
  // Hydration
  { id: 'water', name: 'Water', emoji: '💧', damage: 5, category: 'hydration' },

  // Chores
  { id: 'dishes', name: 'Dishes', emoji: '🍽️', damage: 10, category: 'chores' },
  { id: 'laundry', name: 'Laundry', emoji: '👕', damage: 12, category: 'chores' },
  { id: 'vacuuming', name: 'Vacuuming', emoji: '🧹', damage: 10, category: 'chores' },
  { id: 'cooking', name: 'Cooking', emoji: '🍳', damage: 15, category: 'chores' },
  { id: 'baking', name: 'Baking', emoji: '🥐', damage: 15, category: 'chores' },
  { id: 'other-chore', name: 'Other chore', emoji: '🧽', damage: 10, category: 'chores' },

  // Health
  { id: 'exercise', name: '30 min exercise', emoji: '💪', damage: 15, category: 'health', dailyLimit: 2 },
  { id: 'steps', name: '10k steps', emoji: '👟', damage: 20, category: 'health' },
  { id: 'shower', name: 'Shower', emoji: '🚿', damage: 8, category: 'health' },

  // Self-Care
  { id: 'self-care', name: 'Self-care', emoji: '🧴', damage: 15, category: 'self-care' },
  { id: 'meditate', name: 'Meditate', emoji: '🧘', damage: 10, category: 'self-care' },
  { id: 'sleep', name: '8+ hours sleep', emoji: '😴', damage: 15, category: 'self-care' },
  { id: 'bed-on-time', name: 'Go to bed on time', emoji: '🌙', damage: 15, category: 'self-care' },

  // Productivity
  { id: 'study', name: 'Study/Work session', emoji: '📚', damage: 15, category: 'productivity', dailyLimit: 2 },
  { id: 'journaling', name: 'Journaling', emoji: '📝', damage: 20, category: 'productivity' },
  { id: 'reading', name: 'Reading (30+ min)', emoji: '📖', damage: 15, category: 'productivity' },

  // Entertainment
  { id: 'video-games', name: 'Video game session', emoji: '🎮', damage: 10, category: 'entertainment', dailyLimit: 2 },
  { id: 'watch-show', name: 'Watch show together', emoji: '📺', damage: 30, category: 'entertainment' },
  { id: 'board-game', name: 'Play board game', emoji: '🎲', damage: 25, category: 'entertainment' },

  // Good Habits
  { id: 'no-bad-food', name: 'No bad food today', emoji: '🥗', damage: 20, category: 'good-habits' },
  { id: 'healthy-meal', name: 'Healthy meal', emoji: '🍏', damage: 10, category: 'good-habits', dailyLimit: 3 },
  { id: 'no-social-media', name: 'No social media (2h)', emoji: '📵', damage: 10, category: 'good-habits' },

  // Bonus
  { id: 'call-friend', name: 'Call friend/family', emoji: '📞', damage: 15, category: 'bonus' },
  { id: 'creative', name: 'Creative activity', emoji: '🎨', damage: 12, category: 'bonus' },
  { id: 'instrument', name: 'Practice instrument', emoji: '🎸', damage: 12, category: 'bonus' },
];

export const CATEGORIES: { id: ActionCategory; name: string; emoji: string }[] = [
  { id: 'hydration', name: 'Hydration', emoji: '💧' },
  { id: 'chores', name: 'Chores', emoji: '🧹' },
  { id: 'health', name: 'Health', emoji: '💪' },
  { id: 'self-care', name: 'Self-Care', emoji: '🧴' },
  { id: 'productivity', name: 'Productivity', emoji: '📚' },
  { id: 'entertainment', name: 'Entertainment', emoji: '🎮' },
  { id: 'good-habits', name: 'Good Habits', emoji: '🥗' },
  { id: 'bonus', name: 'Bonus', emoji: '⭐' },
];

export const ENEMIES: Enemy[] = [
  // Level 1-4: Normal enemies
  { id: 'tiny-thought', name: 'Tiny Timid Thought', emoji: '💭', description: 'Just a small worry', tier: 1, type: 'normal' },
  { id: 'mini-motivation', name: 'Mini Motivation Mismatch', emoji: '🔋', description: 'Slightly drained', tier: 1, type: 'normal' },
  { id: 'little-laziness', name: 'Little Laziness Lump', emoji: '💤', description: 'A nap gone wrong', tier: 1, type: 'normal' },

  // Level 5: Hench
  { id: 'delay-demon', name: 'The Delay Demon', emoji: '⏳', description: 'Makes everything take longer', tier: 1, type: 'hench' },

  // Level 6-9: Normal
  { id: 'sock-stealer', name: 'Sock Stealer', emoji: '🧦', description: 'Where did they go?', tier: 1, type: 'normal' },
  { id: 'dust-bunny', name: 'Dust Bunny', emoji: '🐰', description: 'Under the bed', tier: 1, type: 'normal' },
  { id: 'towel-tower', name: 'Towel Tower', emoji: '🧖', description: 'Never dry', tier: 1, type: 'normal' },

  // Level 10: Boss - Laundry Lich
  { id: 'laundry-lich', name: 'The Laundry Lich', emoji: '🧟‍♀️', description: 'Undead piles of clothes', tier: 1, type: 'boss' },

  // Level 11-14: Normal
  { id: 'dust-dragon', name: 'The Dust Dragon', emoji: '🐉', description: 'Under the bed', tier: 2, type: 'normal' },
  { id: 'pollen-puff', name: 'Pollen Puffball', emoji: '🌸', description: 'Seasonal invasion', tier: 2, type: 'normal' },
  { id: 'spider-silk', name: 'Spider Silk Trail', emoji: '🕸️', description: 'Corner cobwebs', tier: 2, type: 'normal' },

  // Level 15: Hench
  { id: 'grime-reaper', name: 'The Grime Reaper', emoji: '🧹', description: 'Spreads mess', tier: 2, type: 'hench' },

  // Level 16-19: Normal
  { id: 'energy-drain', name: 'Energy Drain', emoji: '🔋', description: 'Battery low', tier: 2, type: 'normal' },
  { id: 'inspiration-thief', name: 'Inspiration Thief', emoji: '💡', description: 'Steals ideas', tier: 2, type: 'normal' },
  { id: 'deadline-demon', name: 'Deadline Demon', emoji: '📅', description: 'Always approaching', tier: 2, type: 'normal' },

  // Level 20: Boss - Motivation Muncher
  { id: 'motivation-muncher', name: 'Motivation Muncher', emoji: '🦠', description: 'Saps all your energy', tier: 2, type: 'boss' },

  // Level 21-24: Normal
  { id: 'wrathful-whirlwind', name: 'Wrathful Whirlwind', emoji: '🌀', description: 'Everything everywhere', tier: 3, type: 'normal' },
  { id: 'pandemonium-pinwheel', name: 'Pandemonium Pinwheel', emoji: '🎢', description: 'Controlled chaos', tier: 3, type: 'normal' },
  { id: 'mayhem-molecule', name: 'Mayhem Molecule', emoji: '⚛️', description: 'Building blocks of chaos', tier: 3, type: 'normal' },

  // Level 25: Hench
  { id: 'spark-discord', name: 'The Spark of Discord', emoji: '🔥', description: 'Starts arguments', tier: 3, type: 'hench' },

  // Level 26-29: Normal
  { id: 'todo-tsunami', name: 'To-Do Tsunami', emoji: '📝', description: 'Endless list', tier: 3, type: 'normal' },
  { id: 'worry-wart', name: 'Worry Wart', emoji: '😟', description: 'Always anxious', tier: 3, type: 'normal' },
  { id: 'alarm-fatigue', name: 'Alarm Fatigue', emoji: '⏰', description: 'Snooze button struggle', tier: 3, type: 'normal' },

  // Level 30: Boss - Stress Titan
  { id: 'stress-titan', name: 'The Stress Titan', emoji: '⛰️', description: 'Overwhelming pressure', tier: 3, type: 'boss' },
];

export function getEnemyForLevel(level: number): Enemy {
  const levelType = level % 10 === 0 ? 'boss' : level % 5 === 0 ? 'hench' : 'normal';
  
  const filtered = ENEMIES.filter(e => e.type === levelType);
  const tier = Math.ceil(level / 10);
  const tierEnemies = filtered.filter(e => e.tier === tier);
  
  if (tierEnemies.length === 0) {
    return ENEMIES.find(e => e.type === levelType) || ENEMIES[0];
  }
  
  return tierEnemies[level % tierEnemies.length];
}

export function calculateEnemyHp(level: number, type: 'normal' | 'hench' | 'boss'): number {
  const baseHp = 500;
  const multipliers = { normal: 0.5, hench: 1.0, boss: 2.0 };
  return Math.floor(baseHp * multipliers[type] * Math.pow(1.5, level - 1));
}

export function getStreakMultiplier(streak: number): number {
  if (streak >= 14) return 2.0;
  if (streak >= 7) return 1.5;
  return 1.0;
}

export function getXpForNextLevel(currentLevel: number): number {
  return Math.floor(100 * Math.pow(1.5, currentLevel - 1));
}

export function getActionsForCategory(category: ActionCategory): Action[] {
  return ACTIONS.filter(a => a.category === category);
}
