# Phase 1: Foundation & Setup - Implementation Plan

## Goal Description
Initialize "Project Arkham", a Next.js 14 fan site for Arkham Horror LCG with an immersive "Antigravity" theme. This phase focuses on the technical skeleton: project creation, critical dependencies, and the base dark-mode aesthetic.

## User Review Required
> [!NOTE]
> We will be using `create-next-app` with generic settings first, then enforcing the specific tech stack requirements (Tailwind, Framer Motion).

## Proposed Changes

### Project Initialization
- Initialize Next.js app in the current directory (or a subdirectory if non-empty).
- **Dependencies**:
  - `framer-motion`: For animations.
  - `lucide-react`: For icons.
  - `clsx`, `tailwind-merge`: For dynamic class handling.

### Configuration
#### [MODIFY] tailwind.config.ts
- Define custom colors:
  - `void`: `#0b0d17`
  - `mystic`: `#4c1d95`
  - `parchment`: `#e2d9c2`
  - `clue`: `#84cc16`
- Set default font family to `Inter`, and helper font to `Cinzel`.

#### [MODIFY] app/layout.tsx
- Import `Inter` and `Cinzel` from `next/font/google`.
- Apply `Inter` globally and `Cinzel` to headings variable.

#### [MODIFY] app/globals.css
- Use `@layer base` to set body background to `void` and text to `parchment`.
- Add a custom CSS animation or gradient for the "Fog" effect using `::before` or `::after` on the body.

#### [NEW] lib/utils.ts
- Add standard `cn` utility.

## Verification Plan

### Automated Tests
- Run `npm run dev` to ensure the build succeeds.
- Verify the "Hello World" page loads with the dark theme applied.
