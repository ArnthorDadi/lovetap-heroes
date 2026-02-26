'use client';

interface DamagePopupProps {
  damage: number;
}

export function DamagePopup({ damage }: DamagePopupProps) {
  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
      <div className="animate-bounce">
        <span className="text-5xl font-bold text-orange-500 drop-shadow-lg">
          +{damage}
        </span>
      </div>
    </div>
  );
}
