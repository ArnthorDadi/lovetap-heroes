'use client';

import { useState, useCallback } from 'react';
import type { Action, DailyActionCount } from '@/types';
import { getEnemyForLevel, calculateEnemyHp, getStreakMultiplier, getXpForNextLevel } from '@/lib/game-data';

interface GameState {
  level: number;
  xp: number;
  currentStreak: number;
  enemyHp: number;
  enemyMaxHp: number;
  dailyActions: DailyActionCount;
}

export function useGameState() {
  const [state, setState] = useState<GameState>({
    level: 1,
    xp: 0,
    currentStreak: 3,
    enemyHp: calculateEnemyHp(1, 'normal'),
    enemyMaxHp: calculateEnemyHp(1, 'normal'),
    dailyActions: { _date: new Date().toDateString(), counts: {} },
  });

  const [lastDamage, setLastDamage] = useState<number | null>(null);

  const enemy = getEnemyForLevel(state.level);

  const performAction = useCallback((action: Action) => {
    setState(prev => {
      const today = new Date().toDateString();
      const lastActionDate = prev.dailyActions._date;
      const isNewDay = lastActionDate !== today;

      let newStreak = prev.currentStreak;
      if (isNewDay) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastActionDate === yesterday.toDateString()) {
          newStreak += 1;
        } else if (lastActionDate !== today) {
          newStreak = 1;
        }
      }

      const dailyLimit = action.dailyLimit ?? Infinity;
      const counts = isNewDay ? {} : prev.dailyActions.counts;
      const currentCount = counts[action.id] ?? 0;
      
      if (currentCount >= dailyLimit) {
        return prev;
      }

      const multiplier = getStreakMultiplier(newStreak);
      const damage = Math.floor(action.damage * multiplier);
      const newEnemyHp = Math.max(0, prev.enemyHp - damage);
      
      const xpGain = Math.floor(damage / 2);
      const newXp = prev.xp + xpGain;
      const xpNeeded = getXpForNextLevel(prev.level);
      let newLevel = prev.level;
      let remainingXp = newXp;

      while (remainingXp >= xpNeeded) {
        remainingXp -= xpNeeded;
        newLevel += 1;
      }

      let newEnemyHpFinal = newEnemyHp;
      let newEnemyMaxHp = prev.enemyMaxHp;

      if (newEnemyHp <= 0) {
        newLevel += 1;
        const newEnemy = getEnemyForLevel(newLevel);
        newEnemyMaxHp = calculateEnemyHp(newLevel, newEnemy.type);
        newEnemyHpFinal = newEnemyMaxHp;
      }

      setLastDamage(damage);
      setTimeout(() => setLastDamage(null), 1000);

      return {
        level: newLevel,
        xp: remainingXp,
        currentStreak: newStreak,
        enemyHp: newEnemyHpFinal,
        enemyMaxHp: newEnemyMaxHp,
        dailyActions: {
          _date: today,
          counts: {
            ...counts,
            [action.id]: currentCount + 1,
          },
        },
      };
    });
  }, []);

  const canPerformAction = useCallback((action: Action): boolean => {
    const today = new Date().toDateString();
    const dailyLimit = action.dailyLimit ?? Infinity;
    const isNewDay = state.dailyActions._date !== today;
    const counts = isNewDay ? {} : state.dailyActions.counts;
    const currentCount = counts[action.id] ?? 0;
    return currentCount < dailyLimit;
  }, [state.dailyActions]);

  return {
    ...state,
    enemy,
    performAction,
    canPerformAction,
    lastDamage,
    xpNeeded: getXpForNextLevel(state.level),
  };
}
