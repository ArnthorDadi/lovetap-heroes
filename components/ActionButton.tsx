'use client';

import { Button } from '@/components/ui/button';
import type { Action } from '@/types';
import { getStreakMultiplier } from '@/lib/game-data';

interface ActionButtonProps {
  action: Action;
  streak: number;
  dailyCount: number;
  onClick: () => void;
}

export function ActionButton({ action, streak, dailyCount, onClick }: ActionButtonProps) {
  const dailyLimit = action.dailyLimit ?? Infinity;
  const isDisabled = dailyCount >= dailyLimit;
  const multiplier = getStreakMultiplier(streak);
  const actualDamage = Math.floor(action.damage * multiplier);

  return (
    <Button
      variant="outline"
      className={`
        h-auto py-3 px-4 flex flex-col items-center gap-1
        border-rose-200 hover:bg-rose-50 hover:border-rose-300
        transition-all duration-200 active:scale-95
        ${isDisabled ? 'opacity-40 line-through cursor-not-allowed' : ''}
      `}
      onClick={onClick}
      disabled={isDisabled}
    >
      <span className="text-2xl">{action.emoji}</span>
      <span className="text-sm font-medium text-gray-700">{action.name}</span>
      <span className="text-xs font-bold text-orange-500">+{actualDamage}</span>
      {dailyLimit < Infinity && (
        <span className="text-xs text-gray-400">
          {dailyCount}/{dailyLimit}
        </span>
      )}
    </Button>
  );
}
