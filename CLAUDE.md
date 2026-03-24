# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Preferred**: Use Bun for faster performance (all commands work with both Bun and npm)

- **Development server**: `bun run dev` or `npm run dev` (available at http://localhost:3000)
- **Production build**: `bun run build` or `npm run build`
- **Start production**: `bun run start` or `npm start` (runs on port 6006)
- **Linting**: `bun run lint` or `npm run lint`
- **Storybook dev**: `bun run storybook` or `npm run storybook` (runs on port 6006)
- **Storybook build**: `bun run build-storybook` or `npm run build-storybook`
- **Install dependencies**: `bun install` or `npm install`

## Architecture Overview

This is a **Next.js 16.0.7** application with **React 19** using the App Router pattern with TypeScript and Tailwind CSS. The project is structured as a component library with a comprehensive design system.

### Key Architecture Patterns

- **Component-Based Architecture**: Two main component categories:
  - `atoms/` - Atomic UI components organized by type (banners, blog, contact, etc.)
  - `squarespace/` - Template-style components organized by page type (about, contact, images, etc.)
- **Section Mapping System**: Uses `src/sections/map-sections.ts` for type-safe section configuration with union types
- **Theme System**: Next-themes integration with light/dark mode support
- **Animation System**: GSAP with ScrollTrigger for smooth scroll-based animations
- **State Management**: Zustand for global state (cursor, general stores)

### Directory Structure

- **`src/sections/`**: Main component library
  - `atoms/` - Reusable UI sections with Storybook stories
  - `squarespace/` - Template-based sections
  - `map-sections.ts` - Type definitions for section mapping
- **`src/components/`**:
  - `anti/` - Custom components (background, cursor, swiper, etc.)
  - `ui/` - Radix UI-based components (shadcn/ui pattern)
  - `global/` - Global components like animation wrappers
- **`src/hooks/`**: Custom React hooks for common functionality
- **`src/store/`**: Zustand stores for state management
- **`src/lib/`**: Utilities, constants, and shared logic

### Component Patterns

- All atom components follow the pattern: `ComponentName.tsx`, `ComponentName.stories.tsx`, `data.ts`
- Components use TypeScript with strict typing via `map-sections.ts`
- Styling uses Tailwind CSS with custom presets
- Animation components wrapped with providers for scroll-based animations

### Technology Stack

- **Framework**: Next.js 16.0.7 with App Router
- **React**: React 19.2.1
- **Runtime**: Bun (preferred) or Node.js
- **Styling**: Tailwind CSS with custom presets
- **UI Components**: Radix UI primitives (shadcn/ui pattern)
- **Animations**: GSAP with ScrollTrigger (33+ animation types)
- **Forms**: React Hook Form with Zod validation
- **State**: Zustand
- **Carousels**: Swiper and Embla Carousel
- **Internationalization**: next-i18n-router
- **Error Monitoring**: Sentry (@sentry/nextjs)
- **Analytics**: Google Analytics via @next/third-parties
- **A/B Testing**: Custom A/B testing provider
- **Development**: Storybook 8.4.4 for component development
- **Font**: Figtree (Google Fonts) with system fallbacks
