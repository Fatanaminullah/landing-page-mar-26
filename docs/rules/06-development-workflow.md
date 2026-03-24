# Development Workflow and Best Practices

## Package Manager

**Preferred**: Use Bun for faster performance

- Install: `bun install`
- Run scripts: `bun run <script>`
- All npm commands work with Bun

## Code Quality Standards

### 1. TypeScript Usage

- Use TypeScript for all components and utilities
- Define proper interfaces for component props
- Avoid `any` types - use specific types or `unknown`
- Enable strict type checking

### 2. Import Organization

```tsx
// External libraries first
import React from "react"
import Image from "next/image"

// Internal components and utilities
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"

// Assets and data
import { bgDefault } from "@/assets"
```

### 3. Component Patterns

```tsx
// Preferred component structure
export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // 1. Hooks and state
  const [state, setState] = useState()

  // 2. Event handlers
  const handleClick = () => {
    // Handler logic
  }

  // 3. Render logic
  return (
    <Anim>
      <section className="py-20">{/* Component content */}</section>
    </Anim>
  )
}
```

## Performance Considerations

### 1. Image Optimization

- Use Next.js Image component with proper sizing
- Implement lazy loading for below-fold images
- Provide appropriate alt text for accessibility

### 2. Animation Performance

- Use CSS transforms over position changes
- Leverage the Anim component for consistent performance
- Avoid animating expensive properties

### 3. Bundle Optimization

- Import only needed components from libraries
- Use dynamic imports for heavy components when appropriate

## Responsive Design Workflow

### 1. Mobile-First Approach

Start with mobile design and scale up:

```tsx
<div className="
  px-4 py-8           // Mobile styles (default)
  md:px-8 md:py-12    // Tablet styles
  lg:px-12 lg:py-16   // Desktop styles
">
```

### 2. Testing Breakpoints

Test components at all breakpoints:

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

### 3. Content Adaptation

Ensure content is readable and functional at all sizes:

- Adjust typography scales
- Modify spacing appropriately
- Hide/show elements when necessary
- Maintain touch target sizes (44px minimum)

## Figma Integration Workflow

### 1. Design Review

- Review Figma designs thoroughly before implementation
- Note spacing, typography, and color specifications
- Identify reusable component patterns

### 2. Asset Extraction

- Download all required assets from Figma
- Optimize for web formats (WebP, optimized PNG/JPEG)
- Follow naming conventions for organization

### 3. Implementation Fidelity

- Match designs exactly unless technical constraints exist
- Use design tokens for spacing and colors
- Maintain visual hierarchy and proportions

### 4. Responsive Adaptations

- Use Figma's responsive views when available
- Make informed decisions for breakpoints not shown
- Maintain design intent across all screen sizes

## Error Handling and Debugging

### 1. Error Boundaries

Implement error boundaries for robust user experience

### 2. Console Cleanup

Remove console.log statements before committing

### 3. Accessibility Testing

- Test with screen readers
- Verify keyboard navigation
- Check color contrast ratios
- Validate semantic HTML structure
