# Extract Figma Design Variables

Extract design variables from Figma and convert them to HSL format following AntiPlayground styling system.

## Usage

```
@figma-get-variable --url https://figma.com/design/fileKey/fileName?node-id=1-2 --project savaya
```

## Parameters

- `--url`: Complete Figma URL with node-id parameter (required)
- `--project`: Project name for custom variable prefix (required, e.g., "savaya" creates `--savaya-` prefix)
- `--output`: Output file path (default: `src/app/styles/base/base.css`)
- `--format`: Output format (`css` or `json`, default: `css`)

## Process

1. **Extract Node ID**: Convert URL format to MCP compatible node ID
2. **Get Variables**: Use MCP Figma to fetch variable definitions
3. **Convert to HSL**: Transform colors to HSL format without `hsl()` wrapper
4. **Generate CSS Variables**: Create CSS custom properties following project patterns
5. **Apply Naming Convention**: Use `--{project}-` prefix for custom variables
6. **Name Unnamed Variables**: Generate descriptive names for variables without names

## Variable Naming Strategy

For variables without explicit names, generate descriptive names based on:

- **Colors**: Use semantic names like `primary`, `secondary`, `accent`, `success`, `warning`, `error`
- **Neutral Colors**: Use `gray-{shade}` or `neutral-{shade}` format
- **Spacing**: Use `spacing-{size}` format
- **Typography**: Use `font-{property}` format

Example: An unnamed blue color becomes `--savaya-primary`, an unnamed gray becomes `--savaya-neutral-500`

## Expected Output

**CSS Format** (`src/app/styles/base/base.css`):

```css
/* Figma Design Variables - Generated from node-id: 1:2 */
:root {
  /* Primary Colors */
  --savaya-primary: 217 91% 60%; /* #3B82F6 */
  --savaya-primary-foreground: 210 40% 98%;

  /* Secondary Colors */
  --savaya-secondary: 142 76% 36%; /* #16A34A */
  --savaya-secondary-foreground: 355 100% 97%;

  /* Background Colors */
  --savaya-background: 0 0% 100%; /* #FFFFFF */
  --savaya-card: 210 40% 98%; /* #F8FAFC */

  /* Text Colors */
  --savaya-foreground: 222 84% 5%; /* #0F172A */
  --savaya-muted: 215 16% 47%; /* #64748B */

  /* Border Colors */
  --savaya-border: 214 32% 91%; /* #E2E8F0 */
  --savaya-border-hover: 217 91% 60% / 0.2;

  /* Spacing (if available) */
  --savaya-spacing-xs: 0.25rem; /* 4px */
  --savaya-spacing-sm: 0.5rem; /* 8px */
  --savaya-spacing-md: 1rem; /* 16px */
  --savaya-spacing-lg: 1.5rem; /* 24px */
  --savaya-spacing-xl: 2rem; /* 32px */
}

/* Map to Shadcn variables */
:root {
  --primary: var(--savaya-primary);
  --primary-foreground: var(--savaya-primary-foreground);
  --secondary: var(--savaya-secondary);
  --secondary-foreground: var(--savaya-secondary-foreground);
  --background: var(--savaya-background);
  --card: var(--savaya-card);
  --foreground: var(--savaya-foreground);
  --muted-foreground: var(--savaya-muted);
  --border: var(--savaya-border);
}
```

**JSON Format** (`src/lib/design-tokens.json`):

```json
{
  "colors": {
    "primary": "217 91% 60%",
    "primaryForeground": "210 40% 98%",
    "secondary": "142 76% 36%",
    "secondaryForeground": "355 100% 97%",
    "background": "0 0% 100%",
    "card": "210 40% 98%",
    "foreground": "222 84% 5%",
    "muted": "215 16% 47%",
    "border": "214 32% 91%"
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem"
  },
  "typography": {
    "fontFamily": "Inter, sans-serif",
    "fontSize": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem"
    }
  }
}
```

## Integration Steps

After extraction, the CSS variables are automatically available since `base.css` is imported by default.

**Use in Components**: Apply variables using Tailwind classes

```tsx
<div className="bg-primary text-primary-foreground">
  <h1 className="text-foreground">Title</h1>
  <p className="text-muted-foreground">Description</p>
</div>
```

## Quality Assurance

- ✅ **HSL Format**: All colors in `210 100% 50%` format (no `hsl()` wrapper)
- ✅ **Naming Convention**: Use `--{project}-` prefix for custom variables
- ✅ **Shadcn Mapping**: Map to standard Shadcn variable names
- ✅ **Comments**: Include hex values and source information
- ✅ **Validation**: Verify all variables are valid CSS custom properties
- ✅ **No Arbitrary Values**: All colors have named variables to avoid `text-[#f3f3f3]` usage

## Error Handling

- Invalid URL format → Show proper Figma URL example
- Missing project parameter → Prompt for project name
- Node ID not found → Verify node exists and is accessible
- No variables found → Check if design uses Figma variables
- Color conversion errors → Fallback to original values with warnings
