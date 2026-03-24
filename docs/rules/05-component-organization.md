# Component Organization and Architecture

## Page Component Structure

Organize components by page to maintain clear separation:

```
src/app/
├── page.tsx                 # Homepage
├── _components/             # Homepage-specific components
│   ├── index.tsx           # Export all homepage components
│   ├── HeroSection.tsx
│   ├── IntroSection.tsx
│   └── ...
├── about/
│   ├── page.tsx            # About page
│   └── _components/        # About-specific components
│       ├── index.tsx       # Export all about components
│       ├── TeamSection.tsx
│       └── ...
└── contact/
    ├── page.tsx            # Contact page
    └── _components/        # Contact-specific components
```

## Component Export Pattern

Use index files for clean imports:

```ts
// src/app/about/_components/index.tsx
export { TeamSection } from "./TeamSection"
export { MissionSection } from "./MissionSection"
export { ValuesSection } from "./ValuesSection"

// Usage in page
import { TeamSection, MissionSection } from "./_components"
```

## Global Components

Place reusable components in `src/components`:

```
src/components/
├── ui/                 # Shadcn/Radix UI components
├── anti/              # Custom AntiPlayground components
│   ├── background.tsx
│   ├── breadcrumbs.tsx
│   ├── cursor.tsx
│   ├── cards/         # Card variants (elevated, boxless, outline, overlay)
│   ├── cover/         # Cover sections and scroll hints
│   ├── header/        # Navigation components
│   ├── swiper/        # Carousel navigation and hooks
│   └── ...
├── global/            # Global reusable components
│   └── Anim.tsx      # Animation wrapper (GSAP ScrollTrigger)
├── theme-provider.tsx  # Theme provider (next-themes)
├── abtesting-provider.tsx  # A/B testing provider
└── scroll-provider.tsx    # Scroll tracking provider
```

## Component Documentation

Add documentation for all custom components:

````tsx
/**
 * HeroSection Component
 *
 * Displays the main hero section with background image and call-to-action
 *
 * @example
 * ```tsx
 * <HeroSection
 *   title="Welcome to Antikode"
 *   subtitle="Elevated experiences"
 *   ctaText="Explore Now"
 * />
 * ```
 */
export function HeroSection({ title, subtitle, ctaText }: HeroSectionProps) {
  // Component implementation
}
````

## Component Best Practices

### 1. Single Responsibility

Each component should have one clear purpose

### 2. Prop Interfaces

Define TypeScript interfaces for all props

```tsx
interface HeroSectionProps {
  title: string
  subtitle?: string
  backgroundImage?: string
  className?: string
}
```

### 3. Composition Over Configuration

Prefer composable components over complex prop APIs

### 4. Accessibility First

- Include proper ARIA labels
- Ensure keyboard navigation
- Provide meaningful alt texts
- Follow WCAG guidelines

### 5. Animation Integration

Use the Anim component for consistent animations:

```tsx
import { Anim } from "@/components/global/Anim"

export function SectionComponent() {
  return (
    <Anim variant="fadeInUp">
      <section className="py-20">
        <Anim variant="fadeIn" delay={0.2}>
          <h2>Animated heading</h2>
        </Anim>
      </section>
    </Anim>
  )
}
```
