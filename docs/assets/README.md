# Assets Documentation

This documentation covers the asset management system in the `src/assets` directory.

## Table of Contents

1. [Overview](#overview)
2. [Asset Categories](#asset-categories)
   - [Brand Assets](#brand-assets)
   - [Dummy/Placeholder Assets](#dummyplaceholder-assets)
   - [Background Assets](#background-assets)
   - [Common Assets](#common-assets)
   - [Icons](#icons)
3. [Usage Examples](#usage-examples)
4. [Naming Conventions](#naming-conventions)
5. [File Organization](#file-organization)
6. [Best Practices](#best-practices)

---

## Overview

The assets directory provides a centralized system for managing static images and media files. All assets are imported using Next.js static imports for optimal performance and proper TypeScript support.

**Location:** `src/assets/`

**Key Features:**

- TypeScript support with proper typing
- Next.js static import optimization
- Centralized asset management
- Organized by category (brands, dummies, backgrounds, commons, icons)
- Tree-shakable exports

---

## Asset Categories

### Brand Assets

**Location:** `src/assets/brands.ts`

Contains official brand logos and brand-related imagery.

**Available Assets:**

#### `imgAntikode`

- **Type:** `StaticImageData`
- **Source:** `public/img/brands/antikode.png`
- **Description:** Antikode company logo

**Usage:**

```tsx
import { imgAntikode } from "@/assets"
import Image from "next/image"

;<Image
  src={imgAntikode}
  alt="Antikode Logo"
  width={200}
  height={100}
  className="object-contain"
/>
```

### Dummy/Placeholder Assets

**Location:** `src/assets/dummies.ts`

Contains placeholder images for development, testing, and demonstration purposes.

**Available Assets:**

#### Background Images

- **`bgDefault`** - Primary background image (`bg_default.jpg`)
- **`bgDefault2`** - Secondary background image (`bg_default-2.jpg`)
- **`bgDefault3`** - Tertiary background image (`bg_default-3.jpg`)

#### Content Images

- **`imgDummy1`** - Generic placeholder image 1 (`img_dummy-1.jpg`)
- **`imgDummy2`** - Generic placeholder image 2 (`img_dummy-2.jpg`)
- **`imgDummy3`** - Generic placeholder image 3 (`img_dummy-3.jpg`)
- **`imgDummyBanner`** - Banner placeholder image (`img_dummy-banner.jpg`)
- **`imgDummyNews`** - News article placeholder image (`img_dummy-news.jpg`)

**Usage:**

```tsx
import {
  bgDefault,
  bgDefault2,
  imgDummy1,
  imgDummyBanner,
  imgDummyNews
} from "@/assets"
import Image from "next/image"
import Background from "@/components/anti/background"

// Background component usage
<Background
  alt="Hero background"
  bg={bgDefault}
  bgMobile={bgDefault2}
/>

// Regular image usage
<Image
  src={imgDummy1}
  alt="Placeholder content"
  width={400}
  height={300}
  className="rounded-lg"
/>

// Banner usage
<div className="relative">
  <Image
    src={imgDummyBanner}
    alt="Featured banner"
    fill
    className="object-cover"
  />
</div>

// News article image
<article>
  <Image
    src={imgDummyNews}
    alt="News article featured image"
    width={600}
    height={400}
    className="mb-4 rounded"
  />
  <h2>Article Title</h2>
  {/* Article content */}
</article>
```

### Background Assets

**Location:** `src/assets/bgs.ts`

Contains dedicated background images and textures for different sections and use cases.

**Current Status:** Empty - Ready for background asset imports

**Intended Usage:**

```tsx
// When assets are added to bgs.ts
import { bgHero, bgAbout, bgContact, bgPattern1 } from "@/assets"

// Section-specific backgrounds
;<section className="relative">
  <Image src={bgHero} alt="" fill className="object-cover" />
  <div className="relative z-10">{/* Section content */}</div>
</section>
```

**Recommended Asset Types:**

- Hero section backgrounds
- Page-specific backgrounds
- Texture overlays
- Pattern backgrounds
- Gradient overlays

### Common Assets

**Location:** `src/assets/commons.ts`

Contains shared assets used across multiple components and sections.

**Current Status:** Empty - Ready for common asset imports

**Intended Usage:**

```tsx
// When assets are added to commons.ts
import {
  logoMark,
  defaultAvatar,
  placeholderImage,
  loadingSpinner
} from "@/assets"

// Shared components
<div className="user-profile">
  <Image
    src={user.avatar || defaultAvatar}
    alt={user.name}
    width={48}
    height={48}
    className="rounded-full"
  />
</div>

// Fallback images
<Image
  src={product.image || placeholderImage}
  alt={product.name}
  width={200}
  height={200}
  onError={(e) => {
    e.currentTarget.src = placeholderImage.src
  }}
/>
```

**Recommended Asset Types:**

- Default avatars
- Fallback images
- Loading states
- Common UI elements
- Shared graphics

### Icons

**Location:** `src/assets/icons.ts`

Contains SVG icons and icon-related assets.

**Available Assets:**

#### `icMouse`

- **Type:** `StaticImageData`
- **Source:** `public/img/icons/ic_mouse.svg`
- **Description:** Mouse icon for scroll hints and interactive elements

**Usage:**

```tsx
import { icMouse } from "@/assets"
import Image from "next/image"

// In scroll hint components
<div className="scroll-indicator">
  <Image
    src={icMouse}
    alt="Scroll down"
    width={24}
    height={24}
    className="animate-bounce"
  />
  <span>Scroll Down</span>
</div>

// In cursor components
<div className="custom-cursor">
  <Image
    src={icMouse}
    alt=""
    width={16}
    height={16}
  />
</div>
```

---

## Usage Examples

### Complete Asset Import

```tsx
// Import all assets at once
import {
  // Brand assets
  imgAntikode,

  // Background images (from dummies.ts)
  bgDefault,
  bgDefault2,
  bgDefault3,

  // Content images (from dummies.ts)
  imgDummy1,
  imgDummy2,
  imgDummy3,
  imgDummyBanner,
  imgDummyNews,

  // Background assets (from bgs.ts)
  // bgHero, bgAbout, etc. (when added)

  // Common assets (from commons.ts)
  // logoMark, defaultAvatar, etc. (when added)

  // Icons
  icMouse,
} from "@/assets"
```

### Dynamic Asset Selection

```tsx
import { bgDefault, bgDefault2, bgDefault3 } from "@/assets"

const BackgroundCarousel = () => {
  const backgrounds = [bgDefault, bgDefault2, bgDefault3]
  const [currentBg, setCurrentBg] = useState(0)

  return (
    <div className="relative h-screen overflow-hidden">
      {backgrounds.map((bg, index) => (
        <Image
          key={index}
          src={bg}
          alt={`Background ${index + 1}`}
          fill
          className={`object-cover transition-opacity duration-1000 ${
            index === currentBg ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  )
}
```

### Responsive Asset Usage

```tsx
import { bgDefault, bgDefault2, imgDummy1 } from "@/assets"

const ResponsiveHero = () => {
  return (
    <section className="relative">
      {/* Desktop background */}
      <div className="hidden md:block">
        <Image
          src={bgDefault}
          alt="Hero background"
          fill
          className="object-cover"
        />
      </div>

      {/* Mobile background */}
      <div className="md:hidden">
        <Image
          src={bgDefault2}
          alt="Hero background mobile"
          fill
          className="object-cover"
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 p-8">
        <h1>Hero Title</h1>
        <Image
          src={imgDummy1}
          alt="Featured content"
          width={300}
          height={200}
          className="mt-4 rounded-lg"
        />
      </div>
    </section>
  )
}
```

### Asset Preloading

```tsx
import { bgDefault, imgDummyBanner } from "@/assets"

// In _app.tsx or layout.tsx
const Layout = ({ children }) => {
  useEffect(() => {
    // Preload critical images
    const link1 = document.createElement("link")
    link1.rel = "preload"
    link1.as = "image"
    link1.href = bgDefault.src
    document.head.appendChild(link1)

    const link2 = document.createElement("link")
    link2.rel = "preload"
    link2.as = "image"
    link2.href = imgDummyBanner.src
    document.head.appendChild(link2)
  }, [])

  return <>{children}</>
}
```

---

## Naming Conventions

To maintain consistency and clarity across the asset system, all asset imports must follow specific naming conventions based on their type and purpose.

### Prefix Rules

#### Background Assets (`bg` prefix)

All background images, textures, and background-related assets must use the `bg` prefix followed by a descriptive name in camelCase.

**Examples:**

```typescript
// In bgs.ts or dummies.ts
import bgDefault from "public/img/dummies/bg_default.jpg"
import bgOverview from "public/img/backgrounds/overview-bg.jpg"
import bgHero from "public/img/backgrounds/hero-section.jpg"
import bgPattern from "public/img/backgrounds/geometric-pattern.png"
import bgGradient from "public/img/backgrounds/gradient-overlay.jpg"

export { bgDefault, bgOverview, bgHero, bgPattern, bgGradient }
```

**Usage:**

```tsx
import { bgDefault, bgHero, bgOverview } from "@/assets"

// Section backgrounds
;<section className="relative">
  <Image src={bgHero} alt="" fill className="object-cover" />
  <div className="relative z-10">Content</div>
</section>
```

#### Icons (`ic` prefix)

All icons, UI symbols, and vector graphics must use the `ic` prefix followed by a descriptive name in camelCase.

**Examples:**

```typescript
// In icons.ts
import icMouse from "public/img/icons/ic_mouse.svg"
import icArrow from "public/img/icons/ic_arrow.svg"
import icChevron from "public/img/icons/ic_chevron.svg"
import icClose from "public/img/icons/ic_close.svg"
import icMenu from "public/img/icons/ic_menu.svg"
import icSearch from "public/img/icons/ic_search.svg"

export { icMouse, icArrow, icChevron, icClose, icMenu, icSearch }
```

**Usage:**

```tsx
import { icMouse, icArrow, icClose } from "@/assets"

// Navigation icons
<button className="nav-toggle">
  <Image src={icMenu} alt="Menu" width={24} height={24} />
</button>

// Interactive elements
<div className="scroll-hint">
  <Image src={icMouse} alt="Scroll down" width={20} height={20} />
</div>
```

#### General Images (`img` prefix)

All other images including content images, photos, illustrations, logos, and graphics must use the `img` prefix followed by a descriptive name in camelCase.

**Examples:**

```typescript
// In brands.ts
import imgAntikode from "public/img/brands/antikode.png"
import imgLogomark from "public/img/brands/logomark.svg"

// In dummies.ts
import imgDummy1 from "public/img/dummies/img_dummy-1.jpg"
import imgDummyBanner from "public/img/dummies/img_dummy-banner.jpg"
import imgDummyNews from "public/img/dummies/img_dummy-news.jpg"

// In commons.ts
import imgAbout from "public/img/commons/about-section.jpg"
import imgContact from "public/img/commons/contact-hero.jpg"
import imgPlaceholder from "public/img/commons/placeholder.jpg"
import imgAvatar from "public/img/commons/default-avatar.png"

export {
  // Brand images
  imgAntikode,
  imgLogomark,

  // Content images
  imgAbout,
  imgContact,
  imgPlaceholder,
  imgAvatar,

  // Dummy images
  imgDummy1,
  imgDummyBanner,
  imgDummyNews,
}
```

**Usage:**

```tsx
import { imgAntikode, imgAbout, imgContact, imgPlaceholder } from "@/assets"

// Brand usage
<Image
  src={imgAntikode}
  alt="Antikode Logo"
  width={200}
  height={100}
/>

// Section images
<div className="about-section">
  <Image
    src={imgAbout}
    alt="About our company"
    width={500}
    height={300}
  />
</div>

// Fallback images
<Image
  src={user.avatar || imgPlaceholder}
  alt={user.name}
  width={48}
  height={48}
/>
```

### Naming Pattern Summary

| Asset Type     | Prefix | Example Import         | Example Export       |
| -------------- | ------ | ---------------------- | -------------------- |
| Backgrounds    | `bg`   | `bg_hero-section.jpg`  | `bgHeroSection`      |
| Icons          | `ic`   | `ic_arrow-right.svg`   | `icArrowRight`       |
| General Images | `img`  | `about-hero.jpg`       | `imgAboutHero`       |
| Logos/Brands   | `img`  | `company-logo.png`     | `imgCompanyLogo`     |
| Content        | `img`  | `product-showcase.jpg` | `imgProductShowcase` |

### File Naming vs. Export Naming

#### File Naming (in public/img/)

- Use kebab-case with descriptive names
- Include appropriate prefixes when helpful
- Be descriptive but concise

```
public/img/
├── backgrounds/
│   ├── hero-section.jpg
│   ├── about-bg.jpg
│   └── contact-pattern.png
├── icons/
│   ├── ic_arrow-right.svg
│   ├── ic_menu-hamburger.svg
│   └── ic_close-x.svg
└── content/
    ├── about-team.jpg
    ├── product-showcase.jpg
    └── contact-office.jpg
```

#### Export Naming (in TypeScript files)

- Use camelCase with mandatory prefixes
- Convert kebab-case to camelCase
- Maintain descriptive clarity

```typescript
// Convert file names to export names
hero-section.jpg → bgHeroSection
ic_arrow-right.svg → icArrowRight
about-team.jpg → imgAboutTeam
contact-office.jpg → imgContactOffice
```

### Validation Examples

#### ✅ Correct Naming

```typescript
// Backgrounds
import bgHero from "public/img/backgrounds/hero.jpg"
import bgAbout from "public/img/about/background.jpg"
import bgDefault from "public/img/dummies/bg_default.jpg"

// Icons
import icArrow from "public/img/icons/ic_arrow.svg"
import icMenu from "public/img/icons/menu.svg"
import icClose from "public/img/icons/close-button.svg"

// Images
import imgAntikode from "public/img/brands/antikode.png"
import imgAbout from "public/img/content/about-hero.jpg"
import imgContact from "public/img/content/contact-section.jpg"
```

#### ❌ Incorrect Naming

```typescript
// Wrong prefixes
import heroBackground from "public/img/backgrounds/hero.jpg" // Should be bgHero
import arrowIcon from "public/img/icons/ic_arrow.svg" // Should be icArrow
import aboutImage from "public/img/content/about.jpg" // Should be imgAbout

// Missing prefixes
import defaultBg from "public/img/dummies/bg_default.jpg" // Should be bgDefault
import mouseIcon from "public/img/icons/ic_mouse.svg" // Should be icMouse
import logo from "public/img/brands/antikode.png" // Should be imgAntikode
```

---

## File Organization

### Directory Structure

```
src/assets/
├── index.ts              # Main export file - exports all assets
├── brands.ts             # Brand logos and corporate imagery
├── dummies.ts            # Placeholder and dummy content images
├── bgs.ts                # Dedicated background images and textures
├── commons.ts            # Shared assets used across components
└── icons.ts              # SVG icons and icon assets

public/img/
├── brands/
│   └── antikode.png      # Company logo
├── dummies/
│   ├── bg_default.jpg    # Primary background
│   ├── bg_default-2.jpg  # Secondary background
│   ├── bg_default-3.jpg  # Tertiary background
│   ├── img_dummy-1.jpg   # Placeholder image 1
│   ├── img_dummy-2.jpg   # Placeholder image 2
│   ├── img_dummy-3.jpg   # Placeholder image 3
│   ├── img_dummy-banner.jpg # Banner placeholder
│   └── img_dummy-news.jpg   # News placeholder
├── commons/              # Shared assets directory (when added)
│   ├── default-avatar.png    # Default user avatar
│   ├── placeholder.jpg       # Generic placeholder
│   └── logo-mark.svg         # Logo mark
└── icons/
    └── ic_mouse.svg      # Mouse scroll icon
```

### Export Pattern

Each category file follows a consistent pattern:

```typescript
// Category file (e.g., brands.ts)
import assetName from "public/path/to/asset.ext"

export { assetName }
```

```typescript
// Main index.ts
export * from "./brands"
export * from "./dummies"
export * from "./bgs"
export * from "./commons"
export * from "./icons"
```

---

## Best Practices

### Asset Management

1. **Naming Conventions**: Follow the mandatory prefix rules

   ```typescript
   // Background assets - use 'bg' prefix
   import bgHero from "public/img/backgrounds/hero-section.jpg"
   export { bgHero }

   // Icons - use 'ic' prefix
   import icArrow from "public/img/icons/ic_arrow.svg"
   export { icArrow }

   // All other images - use 'img' prefix
   import imgAbout from "public/img/content/about-hero.jpg"
   export { imgAbout }
   ```

2. **Consistent File Naming**: Use descriptive, kebab-case filenames

   ```typescript
   // Good
   hero-section.jpg → bgHeroSection
   ic_arrow-right.svg → icArrowRight
   about-team.jpg → imgAboutTeam

   // Avoid
   bg1.jpg → unclear purpose
   arrow.svg → missing context
   image.jpg → not descriptive
   ```

3. **Proper Organization**: Group assets by purpose/category

   - `brands/` - Company and brand assets (use `img` prefix)
   - `dummies/` - Development and placeholder content (use appropriate prefixes)
   - `bgs/` - Dedicated background images and textures (use `bg` prefix)
   - `commons/` - Shared assets used across components (use `img` prefix)
   - `icons/` - UI icons and symbols (use `ic` prefix)

4. **TypeScript Support**: Always use static imports for type safety

   ```typescript
   // Good
   import { bgDefault } from "@/assets"

   // Avoid
   const bgDefault = "/img/dummies/bg_default.jpg"
   ```

### Performance Optimization

1. **Image Formats**: Use appropriate formats for different use cases

   - **JPEG**: Photos and complex images (backgrounds, dummy images)
   - **PNG**: Logos with transparency
   - **SVG**: Simple icons and vector graphics

2. **Size Optimization**: Optimize images before adding to public directory

   ```bash
   # Example optimization workflow
   npm install -g imagemin-cli
   imagemin public/img/**/*.{jpg,png} --out-dir=public/img/optimized
   ```

3. **Lazy Loading**: Use Next.js Image component for automatic optimization
   ```tsx
   <Image src={imgDummy1} alt="Description" loading="lazy" placeholder="blur" />
   ```

### Development Workflow

1. **Adding New Assets**:

   ```typescript
   // 1. Add file to appropriate public/img/ subdirectory
   // 2. Import in corresponding assets file with correct prefix

   // Background assets (use 'bg' prefix)
   import bgNewSection from "public/img/backgrounds/new-section.jpg"
   export { bgNewSection }

   // Icons (use 'ic' prefix)
   import icNewIcon from "public/img/icons/ic_new-icon.svg"
   export { icNewIcon }

   // General images (use 'img' prefix)
   import imgNewContent from "public/img/content/new-content.jpg"
   export { imgNewContent }

   // 3. Use in components with proper import
   import { bgNewSection, icNewIcon, imgNewContent } from "@/assets"
   ```

2. **Asset Validation**: Ensure all assets follow naming conventions

   ```typescript
   // Validate prefix usage
   const validateAssetName = (
     name: string,
     type: "background" | "icon" | "image"
   ) => {
     const prefixes = {
       background: "bg",
       icon: "ic",
       image: "img",
     }
     return name.startsWith(prefixes[type])
   }

   // Check exports follow conventions
   import * as assets from "@/assets"
   Object.keys(assets).forEach((asset) => {
     if (asset.startsWith("bg")) console.log("Background:", asset)
     if (asset.startsWith("ic")) console.log("Icon:", asset)
     if (asset.startsWith("img")) console.log("Image:", asset)
   })
   ```

3. **Documentation**: Update this documentation when adding new asset categories

### Accessibility

1. **Alt Text**: Always provide meaningful alt text

   ```tsx
   // Good
   <Image src={imgAntikode} alt="Antikode company logo" />

   // For decorative images
   <Image src={bgDefault} alt="" />
   ```

2. **Semantic Usage**: Use assets appropriately for their intended purpose
   - Brand assets for logos and branding
   - Dummy assets for placeholders only
   - Background assets for section backgrounds and textures
   - Common assets for shared UI elements
   - Icons for UI elements

This asset management system provides a scalable, type-safe, and performance-optimized way to handle static assets in your Next.js application. The new `bgs.ts` and `commons.ts` categories provide better organization for specialized asset types.
