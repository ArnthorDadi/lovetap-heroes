export interface Action {
  id: string;
  name: string;
  emoji: string;
  damage: number;
  category: ActionCategory;
  dailyLimit?: number;
}

export type ActionCategory =
  | 'hydration'
  | 'chores'
  | 'health'
  | 'self-care'
  | 'productivity'
  | 'entertainment'
  | 'good-habits'
  | 'bonus';

export interface ActionLog {
  id: string;
  userId: string;
  actionId: string;
  damage: number;
  streakMultiplier: number;
  timestamp: Date;
}

export interface Enemy {
  id: string;
  name: string;
  emoji: string;
  description: string;
  tier: number;
  type: 'normal' | 'hench' | 'boss';
}

export interface GameState {
  userId: string;
  level: number;
  xp: number;
  currentStreak: number;
  longestStreak: number;
  lastActionDate: Date | null;
  enemy: Enemy;
  enemyHp: number;
  enemyMaxHp: number;
}

export interface DailyActionCount {
  _date?: string;
  counts: Record<string, number>;
}
