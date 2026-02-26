'use client';

import { Card } from '@/components/ui/card';

interface LevelDisplayProps {
  level: number;
  xp: number;
  xpNeeded: number;
}

export function LevelDisplay({ level, xp, xpNeeded }: LevelDisplayProps) {
  const xpPercent = (xp / xpNeeded) * 100;

  return (
    <Card className="border-purple-200 bg-purple-50/80 backdrop-blur-sm">
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⭐</span>
          <div>
            <span className="font-bold text-purple-700">Level {level}</span>
          </div>
        </div>
        <div className="flex-1 max-w-[120px] ml-4">
          <div className="h-2 bg-purple-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-500 transition-all duration-300"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
          <span className="text-xs text-purple-500">{xp}/{xpNeeded} XP</span>
        </div>
      </div>
    </Card>
  );
}
