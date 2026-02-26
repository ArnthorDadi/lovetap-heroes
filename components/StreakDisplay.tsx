'use client';

import { Card } from '@/components/ui/card';
import { getStreakMultiplier } from '@/lib/game-data';

interface StreakDisplayProps {
  streak: number;
}

export function StreakDisplay({ streak }: StreakDisplayProps) {
  const multiplier = getStreakMultiplier(streak);

  return (
    <Card className="border-amber-200 bg-amber-50/80 backdrop-blur-sm">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔥</span>
          <div>
            <span className="font-bold text-amber-700">Day {streak}</span>
            <span className="text-amber-600 text-sm ml-2">
              {streak >= 7 ? '🔥🔥' : ''}
              {streak >= 14 ? '🔥🔥🔥' : ''}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-amber-100 px-3 py-1 rounded-full">
          <span className="text-lg">⚡</span>
          <span className="font-bold text-amber-700">x{multiplier.toFixed(1)}</span>
        </div>
      </div>
    </Card>
  );
}
