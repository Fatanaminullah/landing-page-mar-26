# Project Setup Instructions

## Project Information

- **Project name**: `antiplayground-web-tailwind`
- **Project description**: Modern Next.js web application with comprehensive component library
- **Framework**: Next.js 16.0.7 App Router with TypeScript
- **React**: React 19.2.1
- **Runtime**: Bun (preferred) or Node.js
- **Styling**: Tailwind CSS with Shadcn/ui components
- **Animation**: GSAP with ScrollTrigger for smooth scroll-based animations (33+ animation types)

## Component Libraries and Dependencies

- **IMPORTANT**: Always use components from `src/components` when possible
- Refer to component documentation in `docs/components/README.md`
- Always use Shadcn components from `src/components/ui`
- Use Anim component for animations: `src/components/global/Anim.tsx`

## Development Principles

- Prioritize Figma fidelity to match designs exactly
- Avoid hardcoded values, use design tokens from Figma where available
- Follow WCAG requirements for accessibility
- Add component documentation for all custom components
- Ensure responsiveness across all device sizes

## Example Component Usage

```ts
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"

export default function ExampleComponent() {
  return (
    <Anim variant="fadeInUp" delay={200}>
      <Button variant="primary" className="w-full">
        Click Me
      </Button>
    </Anim>
  )
}
```
