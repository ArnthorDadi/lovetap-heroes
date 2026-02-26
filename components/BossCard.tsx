'use client';

import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import type { Enemy } from '@/types';

interface BossCardProps {
  enemy: Enemy;
  currentHp: number;
  maxHp: number;
  level: number;
  lastDamage: number | null;
}

export function BossCard({ enemy, currentHp, maxHp, level, lastDamage }: BossCardProps) {
  const hpPercent = (currentHp / maxHp) * 100;
  const isLow = hpPercent < 25;

  return (
    <Card className="relative overflow-hidden border-rose-200 bg-white/80 backdrop-blur-sm">
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-4xl">{enemy.emoji}</span>
            <div>
              <h2 className="font-bold text-lg text-gray-800">{enemy.name}</h2>
              <span className="text-xs text-rose-500 font-medium">Lv. {level}</span>
            </div>
          </div>
          <div className={`text-2xl font-bold ${isLow ? 'text-red-500' : 'text-emerald-500'}`}>
            {currentHp}
            <span className="text-sm text-gray-400">/{maxHp}</span>
          </div>
        </div>

        <Progress 
          value={hpPercent} 
          className={`h-3 ${isLow ? 'bg-red-100' : 'bg-emerald-100'}`}
        />

        <div className="flex justify-between mt-1 text-xs text-gray-400">
          <span>{enemy.description}</span>
          <span>{Math.round(hpPercent)}%</span>
        </div>

        {lastDamage && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse">
            <span className="text-4xl font-bold text-orange-500 drop-shadow-lg">
              +{lastDamage}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
