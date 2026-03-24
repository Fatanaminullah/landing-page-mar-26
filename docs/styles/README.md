# Styles Documentation

This documentation covers the styling system in the `src/app/styles` directory.

## Table of Contents

1. [Styles](#styles)
   - [Base Styles](#base-styles)
   - [Component Styles](#component-styles)
   - [Utility Styles](#utility-styles)
2. [Color System](#color-system)
   - [Theme Colors](#theme-colors)
   - [Social Media Colors](#social-media-colors)
   - [Tailwind Colors](#tailwind-colors)
3. ### Best Practices

### Color System

1. **Semantic Names:** Use `bg-primary` instead of `bg-black`
2. **Theme Consistency:** Always use CSS custom properties
3. **Accessibility:** Ensure proper contrast ratios
4. **Dark Mode:** Test all components in both light and dark modes](#usage-examples)
4. [Best Practices](#best-practices)

---

## Styles

The styling system is organized into three main categories: Base, Components, and Utilities.

### Base Styles

**Location:** `src/app/styles/base/`

#### Core Base Styles (`base.css`)

Defines the design system's color palette and theming using CSS custom properties.

**Key Features:**
- ShadCN/UI compatible theme system
- Light and dark mode support
- Semantic color naming
- CSS custom property based

**Theme Structure:**

**Light Theme (`:root`):**
```css
--background: white
--foreground: zinc-900
--primary: black
--secondary: white
--muted: zinc-400
--success: green-500
--destructive: red-500
--border: zinc-400
--radius: 0.5rem
```

**Dark Theme (`.dark`):**
```css
--background: black
--foreground: white
--primary: white
--secondary: zinc-400
/* ... other dark variants */
```

**Brand Colors:**
```css
--brandname-blue: 201 94% 41%
```

**Usage:**
```tsx
// Use semantic colors instead of hardcoded values
<div className="bg-background text-foreground">
  <button className="bg-primary text-primary-foreground">
    Primary Button
  </button>
  <button className="bg-secondary text-secondary-foreground">
    Secondary Button
  </button>
</div>

// Dark mode example
<section className="dark">
  <div className="bg-background text-foreground">
    Dark section content
  </div>
</section>
```

#### Social Media Colors (`colors-social.css`)

Defines CSS variables for popular social media brand colors.

**Available Colors:**
- Instagram: `--instagram`
- Twitter: `--twitter`
- Facebook: `--facebook`
- LinkedIn: `--linkedin`
- YouTube: `--youtube`
- WhatsApp: `--whatsapp`
- TikTok: `--tiktok`
- Discord: `--discord`
- GitHub: `--github`
- Dribbble: `--dribbble`
- Spotify: `--spotify`
- And more...

**Usage:**
```css
.social-instagram {
  background-color: hsl(var(--instagram));
}
```

```tsx
<button 
  className="text-white"
  style={{ backgroundColor: 'hsl(var(--instagram))' }}
>
  Follow on Instagram
</button>
```

#### Tailwind Colors (`colors-tailwind.css`)

Complete Tailwind CSS color palette as CSS custom properties in HSL format.

**Available Color Families:**
- **Grays:** Slate, Gray, Zinc, Neutral, Stone
- **Colors:** Red, Orange, Amber, Yellow, Lime, Green, Emerald, Teal, Cyan, Sky, Blue, Indigo, Violet, Purple, Fuchsia, Pink, Rose

**Usage:**
```css
.custom-blue {
  background-color: hsl(var(--tw-blue-500));
}

.hover-red {
  color: hsl(var(--tw-red-600));
}
```

### Component Styles

**Location:** `src/app/styles/components/`

Custom component-specific styles for interactive elements.

#### Hover Block Animation (`hover-block.css`)

Creates a sliding block effect on hover for buttons and interactive elements.

**Class:** `.hover-blockRight`

**Structure:**
```html
<button class="hover-blockRight">
  <span>Button Text</span>
  <span class="el-block"></span>
</button>
```

**Features:**
- Sliding block animation from right to left
- Smooth cubic-bezier transitions
- Uses semantic CSS variables
- Z-index management for proper layering

**Animation Details:**
- **Duration:** 0.35s
- **Easing:** `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- **Transform:** `scaleX()` for performant animation

#### Hover Underline Animation (`hover-underline.css`)

Creates an animated underline effect for links and text elements.

**Classes:**
- `.hover-underline` - Standard left-to-right animation
- `.hover-underline.inverse` - Right-to-left animation

**Features:**
- Smooth underline animation
- Configurable direction (normal/inverse)
- Uses `::before` pseudo-element
- Semantic color integration

**Usage:**
```tsx
<a href="#" className="hover-underline relative">
  Hover me for underline
</a>

<a href="#" className="hover-underline inverse relative">
  Inverse underline animation
</a>
```

#### Reveal Block Animation (`reveal-block.css`)

Complex reveal animation system for dramatic content entrances.

**Class:** `.revealBlockInUp`

**Animation Sequence:**
1. Content reveals from bottom using `clip-path`
2. Overlay slides out after 1s delay
3. Background images zoom in simultaneously

**Components:**
- **Main element:** Clips in from bottom
- **Overlay (::after):** Slides out upward
- **Background images:** Zoom animation
- **Card backgrounds:** Additional reveal support

**Keyframes:**
- `revealInUp`: Clip-path reveal animation
- `slideOutUp`: Overlay removal animation
- `zoomIn`: Background image scale animation

**Usage:**
```html
<div class="revealBlockInUp relative">
  <div class="bg-image">
    <!-- Background image -->
  </div>
  <div class="card-bg">
    <!-- Card content -->
  </div>
</div>
```

### Utility Styles

**Location:** `src/app/styles/utilities/utilities.css`

Custom utility classes extending Tailwind CSS functionality.

#### Layout Utilities

**Container Padding:**
```css
.container {
  @apply px-5 md:px-10; /* Responsive horizontal padding */
}
```

**Section Spacing:**
- `.py-main` - Large section padding (py-10 md:py-20)
- `.py-main-sm` - Small section padding (py-5 md:py-10)
- `.pt-main` / `.pt-main-sm` - Top padding variants
- `.pb-main` / `.pb-main-sm` - Bottom padding variants

#### Visual Utilities

**Scrollbar Hiding:**
```css
.no-scrollbar {
  -ms-overflow-style: none; /* IE/Edge */
  scrollbar-width: none; /* Firefox */
}
.no-scrollbar::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}
```

**Clipping:**
- `.clip-r` - Right-side clipping
- `.overflow-clip` - Full overflow clipping

#### Interactive Utilities

**Expander Component:**
```css
.expander {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s;
}

.expander.expanded {
  grid-template-rows: 1fr;
}

.expander-content {
  min-height: 0;
  visibility: hidden;
  transition: visibility 0.3s;
}

.expander.expanded .expander-content {
  visibility: visible;
}
```

**Usage:**
```tsx
const [isExpanded, setIsExpanded] = useState(false)

<div className={`expander ${isExpanded ? 'expanded' : ''}`}>
  <div className="expander-content">
    <p>Expandable content here</p>
  </div>
</div>
```

---

## Color System

### Theme Colors

The application uses a semantic color system based on ShadCN/UI principles.

**Primary Colors:**
- `hsl(var(--primary))` - Main brand color (black by default)
- `hsl(var(--secondary))` - Secondary actions (white by default)
- `hsl(var(--accent))` - Accent elements (zinc-400 by default)

**State Colors:**
- `hsl(var(--success))` - Success states (green-500)
- `hsl(var(--destructive))` - Error/danger states (red-500)
- `hsl(var(--muted))` - Muted/disabled states (zinc-400)

**Surface Colors:**
- `hsl(var(--background))` - Main background
- `hsl(var(--card))` - Card backgrounds
- `hsl(var(--popover))` - Overlay backgrounds

### Social Media Colors

Pre-defined brand colors for social media integration:

```tsx
// Example social media button component
const SocialButton = ({ platform, children }) => {
  const colorVar = `--${platform.toLowerCase()}`
  
  return (
    <button
      style={{ backgroundColor: `hsl(var(${colorVar}))` }}
      className="text-white px-4 py-2 rounded"
    >
      {children}
    </button>
  )
}

<SocialButton platform="instagram">Follow on Instagram</SocialButton>
<SocialButton platform="twitter">Follow on Twitter</SocialButton>
```

### Tailwind Colors

All Tailwind CSS colors available as CSS custom properties:

```css
/* Access any Tailwind color */
.custom-element {
  color: hsl(var(--tw-blue-600));
  border-color: hsl(var(--tw-gray-300));
  background: hsl(var(--tw-green-50));
}
```

---

## Usage Examples

### Complete Theme Integration

```tsx
// Theme-aware component
const ThemedCard = ({ children, isDark = false }) => {
  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className="bg-card text-card-foreground border border-border rounded-lg p-6">
        {children}
      </div>
    </div>
  )
}
```

### Interactive Elements

```tsx
// Hover effects
const InteractiveButton = () => {
  return (
    <button className="hover-blockRight relative border border-primary px-6 py-3 overflow-hidden">
      <span>Hover me</span>
      <span className="el-block"></span>
    </button>
  )
}

// Expandable content
const [expanded, setExpanded] = useState(false)

<div className={`expander ${expanded ? 'expanded' : ''}`}>
  <div className="expander-content">
    <p>This content expands smoothly</p>
  </div>
</div>
```

### Animation Integration

```tsx
// Reveal animation
const AnimatedHero = () => {
  return (
    <section className="revealBlockInUp relative overflow-hidden">
      <div className="bg-image">
        <img src="/hero-bg.jpg" alt="Hero background" />
      </div>
      <div className="card-bg relative z-10 p-20">
        <h1>Animated Hero Title</h1>
      </div>
    </section>
  )
}
```

---

## Best Practices

### Font Usage

1. **Use CSS Variables:** Always use `font-sans` class instead of direct font names
2. **Performance:** Fonts are already optimized with `localFont`
3. **Fallbacks:** System fonts are included as fallbacks
4. **Preloading:** Consider preloading critical font weights

### Color System

1. **Semantic Names:** Use `bg-primary` instead of `bg-black`
2. **Theme Consistency:** Always use CSS custom properties
3. **Accessibility:** Ensure proper contrast ratios
4. **Dark Mode:** Test all components in both light and dark modes

```tsx
// Good
<button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Click me
</button>

// Avoid
<button className="bg-black text-white hover:bg-gray-800">
  Click me
</button>
```

### Component Styles

1. **Semantic Structure:** Use proper HTML structure for animations
2. **Performance:** Prefer transform and opacity for animations
3. **Accessibility:** Respect `prefers-reduced-motion`
4. **Browser Support:** Test animations across different browsers

### CSS Organization

1. **Layer System:** Respect `@layer base`, `@layer components`, `@layer utilities`
2. **Specificity:** Keep specificity low and predictable
3. **Documentation:** Comment complex animations and color usage
4. **Maintenance:** Regular audit of unused styles

### Responsive Design

```tsx
// Responsive utilities
<section className="py-main container">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* Responsive grid content */}
  </div>
</section>
```

### Performance Optimization

1. **Critical CSS:** Inline critical styles
2. **Animation Performance:** Use will-change sparingly
3. **Color Variables:** Minimize CSS custom property recalculations

This comprehensive styling system provides a solid foundation for building modern, performant, and maintainable user interfaces with consistent theming and interactive elements.
