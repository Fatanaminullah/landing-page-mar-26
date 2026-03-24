# Font Guidelines and Typography System

## Font Asset Management

### Font File Organization

Store font files in `src/app/fonts/` with clear directory structure:

```
src/app/fonts/
├── index.ts                 # Export all fonts
├── proxima-nova/           # Font family directory
│   ├── thin.woff
│   ├── light.woff
│   ├── regular.woff
│   ├── medium.woff
│   ├── semibold.woff
│   └── bold.woff
├── inter/                  # Another font family
│   ├── regular.woff
│   ├── medium.woff
│   └── bold.woff
└── playfair-display/       # Serif font example
    ├── regular.woff
    ├── medium.woff
    └── bold.woff
```

### Font File Format

- **Preferred format**: `.woff` files
- Download fonts from Figma when possible
- Optimize font files for web performance
- Include only necessary font weights to reduce bundle size

## Font Implementation Patterns

### Local Fonts (Custom Fonts)

Use Next.js `localFont` for custom fonts downloaded from Figma:

```tsx
// src/app/fonts/index.ts
import localFont from "next/font/local"

export const proximaNova = localFont({
  src: [
    {
      path: "./proxima-nova/thin.woff",
      weight: "100",
      style: "normal",
    },
    {
      path: "./proxima-nova/light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "./proxima-nova/regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./proxima-nova/medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "./proxima-nova/semibold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "./proxima-nova/bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-proxima-nova",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
})

export const playfairDisplay = localFont({
  src: [
    {
      path: "./playfair-display/regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./playfair-display/medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "./playfair-display/bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-playfair-display",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
})
```

### Google Fonts

Use Next.js Google Fonts for web fonts when custom font files are not available:

```tsx
// src/app/layout.tsx or src/app/fonts/index.ts
import { Figtree } from "next/font/google"

const figtree = Figtree({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
})

// For serif fonts
import { Playfair_Display } from "next/font/google"

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
})
```

### Font Configuration Options

- **`variable`**: CSS custom property name for the font
- **`display: "swap"`**: Ensures text remains visible during font swap
- **`preload: true`**: Preloads the font for better performance
- **`fallback`**: System fallback fonts for better loading experience

## Typography System Integration

### Tailwind CSS Font Classes

Use semantic font classes in Tailwind configuration:

```tsx
// tailwind.config.ts - Example with local fonts
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-proxima-nova)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair-display)", "Georgia", "serif"],
      },
    },
  },
}

// tailwind.config.ts - Example with Google fonts
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair-display)", "Georgia", "serif"],
      },
    },
  },
}
```

### Automatic Font Application

#### Sans-Serif Font (font-sans)

- **Applied automatically** on `<body>` tag
- Used for general body text, navigation, buttons
- No need to manually apply on child elements
- Default font for the entire application

#### Serif Font (font-serif)

- **Applied automatically** on heading elements (`h1`-`h6`) and `<strong>` tags
- Used for emphasis and hierarchical content
- Creates visual distinction for important text

### Layout Integration

```tsx
// src/app/layout.tsx - With local fonts
import { proximaNova, playfairDisplay } from "./fonts"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${proximaNova.variable} ${playfairDisplay.variable}`}
    >
      <body className="font-sans">{children}</body>
    </html>
  )
}

// src/app/layout.tsx - With Google fonts
import { Figtree } from "next/font/google"

const figtree = Figtree({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${figtree.variable} font-sans`}>{children}</body>
    </html>
  )
}
```

## Usage Examples

### Component Implementation

```tsx
export function TypographyExample() {
  return (
    <div>
      {/* Sans-serif applied automatically */}
      <p className="text-base">
        This paragraph uses the default sans-serif font (Proxima Nova)
      </p>

      {/* Serif applied automatically to headings */}
      <h1 className="text-4xl">
        This heading uses serif font (Playfair Display)
      </h1>

      <h2 className="text-3xl">All headings use serif automatically</h2>

      {/* Strong tags use serif automatically */}
      <p>
        This text has <strong>important emphasis</strong> in serif font.
      </p>

      {/* Manual font class override when needed */}
      <p className="font-serif text-lg">
        This paragraph manually uses serif font
      </p>

      <h3 className="font-sans text-2xl">
        This heading manually uses sans-serif font
      </h3>
    </div>
  )
}
```

### Font Weight Usage

```tsx
export function FontWeightExample() {
  return (
    <div>
      <p className="font-thin">Thin text (100)</p>
      <p className="font-light">Light text (300)</p>
      <p className="font-normal">Normal text (400)</p>
      <p className="font-medium">Medium text (500)</p>
      <p className="font-semibold">Semibold text (600)</p>
      <p className="font-bold">Bold text (700)</p>
    </div>
  )
}
```

## Font Optimization Guidelines

### Performance Best Practices

1. **Include only necessary weights** - Don't load unused font weights
2. **Use font-display: swap** - Ensures text visibility during font load
3. **Preload critical fonts** - Set `preload: true` for above-the-fold fonts
4. **Provide fallback fonts** - System fonts that closely match your custom fonts

### File Size Optimization

```tsx
// ✅ Good - Only include needed weights
export const optimizedFont = localFont({
  src: [
    { path: "./font/regular.woff", weight: "400" },
    { path: "./font/semibold.woff", weight: "600" },
  ],
  // ... other options
})

// ❌ Avoid - Loading unnecessary weights
export const bloatedFont = localFont({
  src: [
    { path: "./font/thin.woff", weight: "100" },
    { path: "./font/extralight.woff", weight: "200" },
    { path: "./font/light.woff", weight: "300" },
    // ... many unused weights
  ],
  // ... other options
})
```

## Figma Integration Workflow

### Font Extraction Process

1. **Identify fonts** in Figma design files
2. **Download font files** in WOFF format when possible
3. **Organize by font family** in appropriate directories
4. **Configure font weights** based on design requirements
5. **Test font rendering** across different browsers and devices

### Design Token Mapping

Map Figma typography styles to Tailwind classes:

```tsx
// Figma: Heading 1 - Playfair Display, 48px, Bold
<h1 className="text-5xl font-bold">

// Figma: Body Text - Proxima Nova, 16px, Regular
<p className="text-base font-normal">

// Figma: Caption - Proxima Nova, 14px, Medium
<span className="text-sm font-medium">
```

## Troubleshooting

### Common Issues

1. **Font not loading**: Check file paths and ensure fonts are in correct directory
2. **Fallback fonts showing**: Verify font files are accessible and properly configured
3. **Layout shifts**: Ensure fallback fonts have similar metrics to custom fonts
4. **Performance issues**: Reduce number of font weights and use font-display: swap

### Browser Compatibility

- **WOFF format** is supported by all modern browsers
- **Fallback fonts** ensure compatibility with older browsers
- **Font-display: swap** provides better user experience during font loading

_This file provides comprehensive font management guidelines while maintaining consistency with all other project instructions._
