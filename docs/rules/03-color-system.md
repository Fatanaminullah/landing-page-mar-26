# Color System and Design Tokens

## Color Variable Naming Convention

- Follow pattern: `--{PROJECT_NAME}-{color-name}`
- Example: `--anti-primary`, `--anti-blue`, `--anti-text-dark`
- All colors defined in `src/app/styles/base/base.css`

## Color Format Requirements

- **Always use HSL format** for color variables
- Format: `--project-color: 210 100% 50%;` (no `hsl()` wrapper)
- This enables opacity modifiers in Tailwind

## Shadcn Integration

- Map custom colors to Shadcn semantic variables
- Use Shadcn color system for consistency
- Examples:
  - `--primary`: Main brand color
  - `--secondary`: Secondary brand color
  - `--accent`: Accent/highlight color
  - `--muted`: Muted text and backgrounds

## Example Color Definitions

```css
:root {
  /* Anti brand colors in HSL format */
  --anti-blue: 193 36% 45%;
  --anti-teal: 192 30% 50%;

  /* Mapped to Shadcn variables */
  --primary: var(--anti-teal);
  --secondary: var(--anti-blue);
}
```

## Usage in Components

```tsx
// Use Shadcn semantic classes
<div className="bg-primary text-primary-foreground">
  <h1 className="text-accent">Title</h1>
</div>

// Opacity modifiers work with HSL
<div className="bg-primary/50 text-muted-foreground">
  Semi-transparent background
</div>
```

## Adding New Colors

1. Define in HSL format in `base.css`
2. Map to appropriate Shadcn variable if needed
3. Use semantic class names in components
4. Document the color purpose and usage
