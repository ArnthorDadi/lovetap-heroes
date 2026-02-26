# Design Document

Mobile-first design for LoveTap Heroes.

---

## Color Palette

### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Rose | `#FB7185` | Primary actions, accents |
| Rose Dark | `#E11D48` | Pressed states, important |
| Rose Light | `#FFE4E6` | Backgrounds, cards |

### Neutral Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#FFF1F2` | Page background |
| Surface | `#FFFFFF` | Cards, modals |
| Text Primary | `#1F2937` | Headings, body |
| Text Secondary | `#6B7280` | Labels, hints |
| Border | `#FECDD3` | Card borders, dividers |

### Game Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Health Bar | `#10B981` | Boss HP bar |
| Health Bar Low | `#EF4444` | Boss HP < 25% |
| XP | `#8B5CF6` | Progress, levels |
| Streak | `#F59E0B` | Streak fire, multipliers |
| Damage | `#FB923C` | Damage numbers |

---

## Typography

- **Font Family**: `Geist Sans` (Next.js default) or `Inter`
- **Headings**: Bold, 24-32px
- **Body**: Regular, 16px
- **Small**: 14px (labels, hints)

---

## Mobile-First Layout

### Main Screen (Single Page)

```
┌─────────────────────────┐
│  [❤️ LoveTap Heroes]    │  ← Header
├─────────────────────────┤
│  ┌─────────────────┐    │
│  │  BOSS NAME      │    │
│  │  ████████░░░░░  │    │  ← Boss Card
│  │  750/1000 HP    │    │
│  │  Lv. 5          │    │
│  └─────────────────┘    │
├─────────────────────────┤
│  🔥 Day 7 | x1.5 ⚡     │  ← Streak Bar
│  [████████░░] 70%       │
├─────────────────────────┤
│  ┌─────────────────┐    │
│  │ +25 Water        │    │
│  │ +20 Dishes       │    │  ← Action Grid
│  │ +15 Cooking      │    │
│  │ +30 Show         │    │
│  │      ...         │    │
│  └─────────────────┘    │
├─────────────────────────┤
│  [Stats] [Settings]     │  ← Bottom Nav
└─────────────────────────┘
```

### Action Carousel

- Horizontal swipeable carousel
- Each "slice" contains actions of the same type
- Swipe left/right to navigate between categories
- Current slice indicator dots at bottom

#### Carousel Slices

| Slice | Actions |
|-------|---------|
| **Hydration** | Water (glass) |
| **Chores** | Dishes, Laundry, Vacuuming, Cooking, Baking, Other chore |
| **Health** | 30 min exercise, 10k steps, Shower |
| **Self-Care** | Self-care, Meditate, 8+ hours sleep, Go to bed on time |
| **Productivity** | Study/Work session, Journaling, Reading |
| **Entertainment** | Video game session, Watch show together, Play board game |
| **Good Habits** | No bad food today, Healthy meal, No social media (2h) |
| **Bonus** | Call friend/family, Creative activity, Practice instrument |

#### Carousel Behavior

- Swipe gesture to navigate
- Tap dots to jump to slice
- Auto-snaps to nearest slice
- Shows 2-3 actions visible per slice on mobile

```
┌─────────────────────────┐
│  [Hydration ▼]          │  ← Category header
├─────────────────────────┤
│  ┌─────────────────┐    │
│  │ 💧 +5          │    │
│  │ Water          │    │
│  └─────────────────┘    │
│  (swipe for more)      │
├─────────────────────────┤
│  ● ○ ○ ○ ○ ○ ○ ○       │  ← Dots
└─────────────────────────┘
```

### Action Button

### Boss Card

- Large, centered
- Boss name prominent
- HP bar with percentage
- Level badge
- Subtle idle animation

---

## Component States

### Action Button

| State | Appearance |
|-------|------------|
| Default | White bg, rose border |
| Pressed | Rose bg, scale down |
| Disabled (daily limit) | Gray, strikethrough |
| Cooldown | Pulsing border |

### Streak Display

| State | Appearance |
|-------|------------|
| Normal | Fire icon, orange |
| Growing | Glowing effect |
| Milestone (7, 14, 30) | Special animation |

### Boss

| State | Appearance |
|-------|------------|
| Idle | Subtle breathing animation |
| Hit | Shake + damage number popup |
| Defeated | Explosion + celebration |

---

## Animations

- **Carousel swipe**: Smooth slide with spring physics
- **Carousel snap**: Auto-center on slice release
- **Action logged**: Button press scale (0.95), damage number floats up
- **Boss hit**: Brief shake, HP bar animates down
- **Boss defeated**: Particles, new boss fades in
- **Streak milestone**: Fire glow effect
- **Level up**: XP bar fills, confetti

---

## Mobile Considerations

- Large tap targets (min 44px)
- Bottom-heavy actions (easy to reach with thumb)
- Minimal scrolling
- Portrait orientation primary
- Touch feedback (haptic if available)

---

## UI Components

### Required Components

1. **BossCard** - Boss display with HP bar
2. **ActionCarousel** - Swipeable carousel of actions by category
3. **ActionButton** - Individual action trigger
4. **StreakDisplay** - Current streak and multiplier
5. **DamagePopup** - Floating damage number
6. **LevelBadge** - User level display
7. **Toast** - Notifications (sonner)

### Optional Components

- **RewardDialog** - Boss defeat rewards
- **DailyChest** - Daily login reward
- **StatsPanel** - Detailed statistics
- **SettingsPanel** - Preferences

---

## Key Screens

1. **Home** - Main gameplay
2. **Stats** - XP, total damage, history
3. **Settings** - Notifications, sound, reset

---

## Accessibility

- Minimum contrast ratio 4.5:1
- Screen reader labels
- Reduced motion support
- Large text support
