# Game Concept

A wholesome game where your girlfriend's real-life actions deal damage to a boss. Turn daily habits into visible progress.

---

## Phased Implementation

### Phase 1: MVP (Core Loop)

1. **Firebase Auth** - Email/password or magic link for user login
2. **Action Logging** - Log actions from predefined list
3. **Boss Display** - Boss card with HP bar, name, level
4. **Damage System** - Apply action damage to boss HP
5. **Streak Tracking** - Track consecutive days, reset on miss

### Phase 2: Progression

6. **XP & Leveling** - XP per action, level increases base damage
7. **Boss Progression** - New boss spawns when defeated (higher HP/level)
8. **Rewards** - Unlock messages/coupons on boss defeat
9. **Daily Login** - Small daily reward chest

### Phase 3: Polish

10. **Animations** - Damage numbers, HP bar transitions, defeat celebration
11. **Sound Effects** - Optional audio feedback
12. **Toast Notifications** - "Dealt 25 damage!", "Boss defeated!"

---

## Actions

### Daily Actions (unlimited)

| Action | Damage |
|--------|--------|
| Drink glass of water | 5 |
| Dishes | 10 |
| Laundry | 12 |
| Vacuuming | 10 |
| Cooking | 15 |
| Baking | 15 |
| Other chore | 10 |
| Shower | 8 |

### Limited Daily Actions

| Action | Damage | Daily Limit |
|--------|--------|--------------|
| 30 min exercise | 15 | 2x |
| Study/Work session | 15 | 2x |
| Video game session | 10 | 2x |
| Healthy meal | 10 | 3x |

### Once Per Day

| Action | Damage |
|--------|--------|
| Watch show together | 30 |
| Play board game | 25 |
| Journaling | 20 |
| Reading (30+ min) | 15 |
| Self-care | 15 |
| No bad food today | 20 |
| 10k steps | 20 |
| Meditate | 10 |
| Go to bed on time | 15 |
| Call friend/family | 15 |
| Creative activity | 12 |
| Practice instrument | 12 |
| No social media (2h) | 10 |
| 8+ hours sleep | 15 |

---

## Streak Multiplier

- Day 1-6: x1.0
- Day 7-13: x1.5
- Day 14+: x2.0
- Missing a day resets streak

## Bosses

Each boss has: name, theme, maxHP, level

Examples: Procrastination Phantom, Laundry Lich, Chaos Dragon, Stress Titan, Monday Monster

---

## Data Model

```typescript
// users/{uid}
{ uid, name, level, xp, currentStreak, longestStreak, lastActionDate }

// boss/{bossId}
{ name, theme, maxHP, currentHP, level }

// actions/{actionId}
{ userId, actionType, damage, streakMultiplier, timestamp }
```

## Tone

Warm, playful, celebratory. Never punishing—only motivating.
