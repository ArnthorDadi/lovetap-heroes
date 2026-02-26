# Tech Stack

**Frontend**: Next.js + TypeScript + Tailwind CSS + shadcn/ui  
**Backend**: Firebase (Auth + Firestore)  
**Hosting**: Vercel

# Architecture

```
Next.js App → Firebase Auth → Firestore (users, boss, actions)
```

# Firestore Schema

```typescript
// users/{uid}
{ uid, name, level, currentStreak, longestStreak, lastActionDate }

// boss/{bossId}
{ name, maxHP, currentHP, level }

// actions/{actionId}
{ userId, actionType, damage, timestamp }
```

# Setup

```bash
npx create-next-app@latest lovetap-heroes --typescript --tailwind --app
cd lovetap-heroes
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card progress badge dialog toast
npm install firebase
```

Create `/lib/firebase.ts` to initialize Firebase.

# Recommended shadcn Components

`button`, `card`, `progress`, `badge`, `dialog`, `toast`

# Core Features

- Daily actions deal damage to boss
- Boss HP bar with animations
- Streak system with damage multiplier
- Daily reward chest
- Level-up system
- Boss respawn on defeat
