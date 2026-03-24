# Tailwind CSS Styling Guidelines

## Class Name Conventions

- Follow Tailwind CSS conventions for all class names
- **Avoid arbitrary values** in Tailwind classes
- Use design tokens from Figma or Tailwind's built-in values
- Prefer semantic utility classes over custom values

## Responsive Design

- Mobile-first approach
- Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- Ensure all components work across device sizes

## Global Styles

- Use `src/app/styles/base/base.css` for global styles
- Avoid inline styles unless truly necessary
- Keep styles maintainable and consistent

## Component Structure

- Place UI components in `src/components`
- Organize page-specific components in section directories
- Example: `src/app/about/_components/` for About page components
