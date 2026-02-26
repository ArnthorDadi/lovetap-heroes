'use client';

import { Toaster } from '@/components/ui/sonner';
import { BossCard } from '@/components/BossCard';
import { StreakDisplay } from '@/components/StreakDisplay';
import { LevelDisplay } from '@/components/LevelDisplay';
import { ActionCarousel } from '@/components/ActionCarousel';
import { useGameState } from '@/hooks/useGameState';
import { getActionsForCategory, CATEGORIES } from '@/lib/game-data';

export default function Home() {
  const game = useGameState();

  return (
    <div className="min-h-screen bg-rose-50">
      <Toaster position="top-center" />
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-rose-100 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-center gap-2">
          <span className="text-2xl">❤️</span>
          <h1 className="text-xl font-bold text-rose-500">LoveTap Heroes</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* Boss Card */}
        <BossCard
          enemy={game.enemy}
          currentHp={game.enemyHp}
          maxHp={game.enemyMaxHp}
          level={game.level}
          lastDamage={game.lastDamage}
        />

        {/* Streak & Level */}
        <div className="space-y-2">
          <StreakDisplay streak={game.currentStreak} />
          <LevelDisplay 
            level={game.level} 
            xp={game.xp} 
            xpNeeded={game.xpNeeded}
          />
        </div>

        {/* Action Carousel */}
        <div className="pb-20">
          <ActionCarousel
            dailyActions={game.dailyActions}
            streak={game.currentStreak}
            onAction={game.performAction}
            canPerformAction={game.canPerformAction}
          />
        </div>
      </main>

      {/* Mobile bottom nav placeholder */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-rose-100">
        <div className="max-w-md mx-auto flex justify-around py-3">
          <button className="flex flex-col items-center gap-1 text-rose-500">
            <span className="text-xl">🎮</span>
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <span className="text-xl">📊</span>
            <span className="text-xs">Stats</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <span className="text-xl">⚙️</span>
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
