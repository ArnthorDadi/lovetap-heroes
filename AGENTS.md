# AGENTS.md - Development Guidelines for LoveTap Heroes

## Project Overview

A gamified web experience (Next.js webapp) where real-life couple actions deal damage to a shared boss, with daily rewards and streak tracking. Built with React, TypeScript, Tailwind CSS, shadcn/ui, and Firebase.

---

## Build / Lint / Test Commands

### Installation & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Linting & Type Checking

```bash
# Run ESLint
npm run lint

# Run TypeScript type check
npx tsc --noEmit
```

### Testing

```bash
# Run all tests
npm test

# Run a single test file
npm test -- UserProfile.test.tsx

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

---

## Code Style Guidelines

### General Principles

- **Use functional components** with hooks instead of class components
- **Keep components small** and focused on a single responsibility
- **Extract reusable logic** into custom hooks
- **Use early returns** to reduce nesting
- **Avoid unnecessary comments** - code should be self-documenting

### TypeScript

- **Always define types** for props, state, and function returns
- **Use strict typing** - avoid `any`, prefer `unknown` when type is uncertain
- **Use generics** for reusable component props
- **Prefer interfaces** for object shapes, types for unions/aliases
- **Use `type` over `interface`** unless extending is needed

```typescript
// Good
interface UserProfile {
  uid: string;
  name: string;
  level: number;
  currentStreak: number;
}

// Bad
const user = { uid: '123', name: 'John' }; // no type
```

### Naming Conventions

- **Components**: PascalCase (e.g., `BossCard.tsx`, `ActionPanel.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useStreak`, `useBossHP`)
- **Utility functions**: camelCase (e.g., `calculateDamage`, `formatDate`)
- **Constants**: UPPER_SNAKE_CASE for config values (e.g., `MAX_STREAK_DAYS`)
- **Files**: kebab-case for non-component files (e.g., `firebase-config.ts`)
- **Booleans**: Use `is`, `has`, `can`, `should` prefixes (e.g., `isLoading`, `hasError`)

### Imports

- **Order imports**:
  1. External libraries (React, Next.js, Firebase)
  2. shadcn/ui components
  3. Internal components
  4. Hooks and utilities
  5. Types
- **Use absolute imports** configured via `tsconfig.json` paths
- **Avoid default exports** - prefer named exports for consistency

```typescript
// Grouped and ordered
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

import { BossCard } from '@/components/BossCard';
import { ActionPanel } from '@/components/ActionPanel';

import { useStreak } from '@/hooks/useStreak';
import { calculateDamage } from '@/lib/utils';

import type { User, Boss } from '@/types';
```

### React Patterns

- **Colocate** components with their styles and tests
- **Use proper key props** in lists - avoid using index as key
- **Memoize expensive calculations** with `useMemo` and `useCallback`
- **Extract form logic** into separate components or use react-hook-form
- **Handle loading/error states** explicitly in async components

### Tailwind CSS

- **Use utility classes** for styling - avoid custom CSS when possible
- **Group related classes** logically (layout → spacing → visual → responsive)
- **Use `cn()` utility** from `@/lib/utils` for conditional classes
- **Extract repeated patterns** into reusable component props or custom utilities
- **Use semantic color tokens** from `tailwind.config.ts` - avoid hardcoded colors

```typescript
// Good
<div className={cn(
  "flex items-center justify-between",
  "p-4 rounded-lg",
  "bg-card text-card-foreground",
  isActive && "ring-2 ring-primary"
)} />

// Bad
<div style={{ display: 'flex', padding: '16px', backgroundColor: '#fff' }}>
```

### shadcn/ui Usage

- **Install components** via CLI: `npx shadcn-ui@latest add button`
- **Customize in `components.json`** - modify theme colors, border radius
- **Extend components** by copying and modifying - don't modify node_modules
- **Use Radix UI primitives** for accessible interactive components

### Error Handling

- **Use try/catch** for async operations with user feedback
- **Display user-friendly error messages** - avoid exposing internals
- **Log errors** to console/error tracking service in development
- **Handle Firebase errors** with proper error codes and messages

```typescript
// Good
try {
  await logAction(userId, actionType);
} catch (error) {
  console.error('Failed to log action:', error);
  toast({ title: 'Error', description: 'Failed to save action. Please try again.' });
}
```

### Firebase / Firestore

- **Use Firestore Emulator** for local development
- **Secure rules** in `firestore.rules` - always validate on server
- **Use batched writes** for multiple document updates
- **Implement optimistic updates** for better UX
- **Index complex queries** - check console for missing index warnings

### File Organization

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx
│   └── layout.tsx
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── boss/               # Boss-related components
│   └── actions/            # Action-related components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (firebase, utils)
├── types/                  # TypeScript type definitions
└── stores/                 # State management (Zustand/Context)
```

---

## Testing Guidelines

- **Write tests** for utility functions and complex hooks
- **Use React Testing Library** for component tests
- **Test user interactions** rather than implementation details
- **Mock Firebase** in tests - avoid actual database calls

---

## Git Conventions

- **Use conventional commits**: `feat:`, `fix:`, `refactor:`, `docs:`
- **Keep commits small** and focused
- **Write descriptive PR titles** and summaries

---

## Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Firebase Docs](https://firebase.google.com/docs)
