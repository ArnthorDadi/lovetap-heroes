'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ActionButton } from './ActionButton';
import { CATEGORIES, getActionsForCategory } from '@/lib/game-data';
import type { Action, ActionCategory, DailyActionCount } from '@/types';

interface ActionCarouselProps {
  dailyActions: DailyActionCount;
  streak: number;
  onAction: (action: Action) => void;
  canPerformAction: (action: Action) => boolean;
}

export function ActionCarousel({ dailyActions, streak, onAction, canPerformAction }: ActionCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const today = new Date().toDateString();
  const isNewDay = dailyActions._date !== today;

  const getCount = (actionId: string): number => {
    if (isNewDay) return 0;
    return dailyActions.counts[actionId] ?? 0;
  };

  const activeCategory = CATEGORIES[activeIndex];
  const categoryActions = getActionsForCategory(activeCategory.id);

  return (
    <div className="w-full">
      {/* Category Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">{activeCategory.emoji}</span>
          <span className="font-semibold text-gray-700">{activeCategory.name}</span>
        </div>
        <span className="text-sm text-gray-400">
          {activeIndex + 1}/{CATEGORIES.length}
        </span>
      </div>

      {/* Actions Grid */}
      <Card className="border-rose-100 p-3">
        <div className="grid grid-cols-2 gap-2">
          {categoryActions.map(action => (
            <ActionButton
              key={action.id}
              action={action}
              streak={streak}
              dailyCount={getCount(action.id)}
              onClick={() => onAction(action)}
            />
          ))}
        </div>
      </Card>

      {/* Dots Navigation */}
      <div className="flex justify-center gap-2 mt-4">
        {CATEGORIES.map((category, index) => (
          <button
            key={category.id}
            onClick={() => setActiveIndex(index)}
            className={`
              w-2 h-2 rounded-full transition-all duration-200
              ${index === activeIndex 
                ? 'bg-rose-400 w-6' 
                : 'bg-rose-200 hover:bg-rose-300'
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}
