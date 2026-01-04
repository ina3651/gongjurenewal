# Gongju High School Website Renewal

## Task 1: Setup Data Constants
- [x] Create `lib/constants.ts` <!-- id: 0 -->
    - [x] Define `NAV_ITEMS` (6 menus) <!-- id: 1 -->
    - [x] Define `QUICK_LINKS` (Dashboard icons) <!-- id: 2 -->
    - [x] Define `HERO_CONTENT` <!-- id: 3 -->

## Future Tasks
- [x] Task 2: Build Safe Skeleton Page <!-- id: 4 -->
    - [x] Create `app/page.tsx` with Standard HTML & Tailwind <!-- id: 5 -->
    - [x] Implement Header with `NAV_ITEMS` <!-- id: 6 -->
    - [x] Implement Hero with `HERO_CONTENT` <!-- id: 7 -->
    - [x] Implement Quick Access with `QUICK_LINKS` <!-- id: 8 -->
    - [x] Add Notice Section placeholder <!-- id: 9 -->
- [x] Task 3: Refactor into Components <!-- id: 10 -->
    - [x] Create `components/Navbar.tsx` <!-- id: 11 -->
    - [x] Create `components/Hero.tsx` <!-- id: 12 -->
    - [x] Update `app/page.tsx` <!-- id: 13 -->

- [x] Task 4-2: Apply Icons Inline <!-- id: 17 -->
    - [x] Add `"use client";` to `app/page.tsx` <!-- id: 18 -->
    - [x] Import `lucide-react` icons <!-- id: 19 -->
    - [x] Update Quick Links with icons <!-- id: 20 -->
    - [x] Style icon wrappers <!-- id: 21 -->
- [x] Task 5-1: Simple Mobile Toggle <!-- id: 22 -->
    - [x] Add `useState` and icons to `components/Navbar.tsx` <!-- id: 23 -->
    - [x] Implement toggle logic (`isOpen`) <!-- id: 24 -->
    - [x] Add mobile dropdown menu <!-- id: 25 -->
- [x] Task 5-2: Search Bar UI <!-- id: 26 -->
    - [x] Import `Search` icon <!-- id: 27 -->
    - [x] Add Search visual components to Navbar <!-- id: 28 -->
    - [x] Style for desktop view <!-- id: 29 -->
- [x] Task 6: Upgrade Notice Widget with Tabs <!-- id: 30 -->
    - [x] Update `lib/constants.ts` with `NOTICE_DATA` and categories <!-- id: 31 -->
    - [x] Create `components/NoticeBoard.tsx` with Tabs & Filter <!-- id: 32 -->
    - [x] Integrate `NoticeBoard` into `app/page.tsx` <!-- id: 33 -->
- [ ] Task 7: Add "Special Programs" Section <!-- id: 34 -->
    - [ ] Create specialized cards (ACE, Civil Service) <!-- id: 35 -->
    - [ ] Insert below Quick Links in `app/page.tsx` <!-- id: 36 -->
- [x] Task 8: Add Breadcrumbs and Footer <!-- id: 37 -->
    - [x] Create `components/Breadcrumb.tsx` <!-- id: 38 -->
    - [x] Create `components/Footer.tsx` <!-- id: 39 -->
- [x] Add Footer to `app/layout.tsx` <!-- id: 40 -->

- [x] Task 9: Final Code Cleanup <!-- id: 41 -->
    - [x] Remove unused imports and dead code <!-- id: 42 -->
    - [x] Remove console logs and instructional comments <!-- id: 43 -->
- [x] formatting checks <!-- id: 44 -->

- [x] Task 10: Update Metadata <!-- id: 45 -->
    - [x] Update title to `"공주고등학교 | 자율형 공립고 2.0"` <!-- id: 46 -->
    - [x] Update description <!-- id: 47 -->
- [x] Ensure `lang="ko"` <!-- id: 48 -->

- [x] Task 11: Generate Professional README <!-- id: 50 -->
- [x] Create `README.md` with project details and instructions <!-- id: 51 -->

- [x] Task 12: Verify .gitignore <!-- id: 52 -->
    - [x] Check for standard Next.js patterns <!-- id: 53 -->
    - [x] Update or create if necessary <!-- id: 54 -->
