# MCP Figma Integration Instructions

This file provides comprehensive guidance for AI assistants using MCP Figma tools to generate code that follows project conventions.

## 🎯 Core Requirements

When using MCP Figma tools, you MUST:

1. **Always call `get_image` after `get_code`** to provide visual context
2. **Extract node IDs correctly** from Figma URLs
3. **Follow all project patterns** defined in other instruction files
4. **Generate TypeScript components** with proper interfaces
5. **Use HSL color format** for any extracted colors
6. **Wrap components with Anim** for animations
7. **Ensure mobile-first responsive** design

## 🔗 Node ID Extraction

Extract node IDs from Figma URLs correctly:

```
URL: https://figma.com/design/fileKey/fileName?node-id=1-2
Node ID: "1:2"

URL: https://figma.com/design/fileKey/fileName?node-id=123-456
Node ID: "123:456"
```

**Pattern**: Convert hyphens to colons in the node-id parameter.

## 🎨 Design Token Extraction Workflow

### 1. Color Variables from Figma

When extracting colors from Figma variables:

```tsx
// ✅ Convert Figma colors to HSL format
// Figma: #3B82F6 → HSL: 217 91% 60%
:root {
  --anti-primary: 217 91% 60%;
  --primary: var(--anti-primary);
}

// ✅ Use in components
<div className="bg-primary text-primary-foreground">
```

### 2. Spacing and Typography

Extract spacing and typography from Figma and map to Tailwind classes:

```tsx
// ✅ Map Figma spacing to Tailwind
// Figma: 32px → Tailwind: py-8 (32px = 8 * 4px)
// Figma: 64px → Tailwind: py-16 (64px = 16 * 4px)

<section className="py-8 md:py-16">
```

## 🧩 Component Generation Workflow

### 1. Standard Component Structure

Generated components MUST follow this pattern:

```tsx
import React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { bgDefault } from "@/assets"

interface ComponentNameProps {
  title?: string
  subtitle?: string
  className?: string
}

/**
 * ComponentName
 *
 * [Brief description of the component based on Figma design]
 *
 * @param props - Component props
 */
export function ComponentName({
  title = "Default Title",
  subtitle,
  className,
}: ComponentNameProps) {
  return (
    <Anim>
      <section className={`py-12 md:py-20 ${className || ""}`}>
        <div className="container mx-auto px-4">{/* Component content */}</div>
      </section>
    </Anim>
  )
}
```

### 2. Responsive Design Rules

Apply mobile-first responsive design:

```tsx
// ✅ Mobile-first approach
<div className="
  px-4 py-8           // Mobile (default)
  md:px-8 md:py-12    // Tablet (768px+)
  lg:px-12 lg:py-16   // Desktop (1024px+)
">

// ✅ Typography scaling
<h1 className="
  text-2xl            // Mobile
  md:text-4xl         // Tablet
  lg:text-6xl         // Desktop
">

// ✅ Grid layouts
<div className="
  grid grid-cols-1    // Mobile
  md:grid-cols-2      // Tablet
  lg:grid-cols-3      // Desktop
  gap-4 md:gap-6 lg:gap-8
">
```

### 3. Asset Integration

For images and assets:

```tsx
// ✅ Use bgDefault for development
import { bgDefault } from "@/assets"

// ✅ Proper Next.js Image usage
<div className="relative aspect-[16/9] w-full">
  <Image
    src={bgDefault}
    alt="Descriptive alt text from Figma design"
    fill
    className="object-cover"
  />
</div>

// ✅ Background images with overlay
<div
  className="relative bg-cover bg-center"
  style={{ backgroundImage: `url(${bgDefault})` }}
>
  <div className="absolute inset-0 bg-black/50" />
  <div className="relative z-10">
    {/* Content */}
  </div>
</div>
```

## � Color System Integration

### 1. Extract and Convert Colors

When Figma provides color variables:

```tsx
// ✅ Extract from Figma and convert to HSL
// Use mcp_figma_get_variable_defs to get Figma variables
// Convert hex/rgb to HSL format

:root {
  /* Extracted from Figma */
  --anti-primary: 217 91% 60%;    /* #3B82F6 */
  --anti-secondary: 142 76% 36%;  /* #16A34A */

  /* Map to Shadcn variables */
  --primary: var(--anti-primary);
  --secondary: var(--anti-secondary);
}
```

### 2. Use Semantic Classes

```tsx
// ✅ Use semantic Shadcn classes
<Button variant="default" className="bg-primary hover:bg-primary/90">
  Primary Action
</Button>

<div className="bg-secondary/10 text-secondary-foreground">
  Secondary content
</div>
```

## 📱 Component Organization

### 1. File Placement

Place generated components according to project structure:

```tsx
// ✅ Page-specific components
src / app / about / _components / TeamSection.tsx

// ✅ Global reusable components
src / components / ui / CustomCard.tsx

// ✅ Export pattern
// src/app/about/_components/index.tsx
export { TeamSection } from "./TeamSection"
export { MissionSection } from "./MissionSection"
```

### 2. Documentation Requirements

Include proper documentation:

````tsx
/**
 * HeroSection Component
 *
 * Generated from Figma design: [node-id]
 *
 * Features:
 * - Responsive background image
 * - Animated text entrance
 * - Call-to-action button
 * - Mobile-optimized layout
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
````

## 🔄 MCP Figma Tool Usage Pattern

### 1. Recommended Tool Sequence

```bash
1. mcp_figma_get_code(nodeId) - Get initial code
2. mcp_figma_get_image(nodeId) - Get visual context
3. mcp_figma_get_variable_defs(nodeId) - Get design tokens
4. Apply project patterns and generate final component
```

### 2. Code Fidelity Checklist

- ✅ Visual layout matches Figma design exactly
- ✅ Colors extracted and converted to HSL format
- ✅ Spacing mapped to Tailwind classes
- ✅ Typography scales properly across breakpoints
- ✅ Interactive elements use Shadcn components
- ✅ Proper TypeScript interfaces defined
- ✅ Component wrapped with Anim for animations
- ✅ Accessibility attributes included
- ✅ Mobile-first responsive implementation

## 🚨 Common Pitfalls to Avoid

### 1. Color Format Issues

```tsx
// ❌ Wrong format
--color: hsl(217, 91%, 60%);

// ✅ Correct format
--color: 217 91% 60%;
```

### 2. Missing Animation Wrapper

```tsx
// ❌ No animation wrapper
export function Section() {
  return <section>Content</section>
}

// ✅ Proper animation wrapper
export function Section() {
  return (
    <Anim>
      <section>Content</section>
    </Anim>
  )
}
```

### 3. Hardcoded Values

```tsx
// ❌ Hardcoded arbitrary values
<div className="p-[32px] text-[#3B82F6]">

// ✅ Semantic Tailwind classes
<div className="p-8 text-primary">
```

### 4. Missing Responsive Design

```tsx
// ❌ No responsive considerations
<div className="text-6xl px-12">

// ✅ Mobile-first responsive
<div className="text-2xl md:text-4xl lg:text-6xl px-4 md:px-8 lg:px-12">
```

## � Reference Links

- **[📋 Master Index](./README.md)** - Overview and quick reference
- **[🏗️ Project Setup](./01-project-setup.instructions.md)** - Project fundamentals
- **[🎨 Styling Guidelines](./02-styling-guidelines.instructions.md)** - Tailwind CSS conventions
- **[🌈 Color System](./03-color-system.instructions.md)** - Design tokens and colors
- **[🖼️ Image Assets](./04-image-assets.instructions.md)** - Asset management
- **[🧩 Component Organization](./05-component-organization.instructions.md)** - Architecture patterns
- **[⚡ Development Workflow](./06-development-workflow.instructions.md)** - Best practices

---

_This file provides specific guidance for MCP Figma integration while maintaining consistency with all other project instructions._
