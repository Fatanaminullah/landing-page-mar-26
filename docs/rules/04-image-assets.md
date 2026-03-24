# Image Asset Management

## Directory Structure

Organize images in `public/img/` with clear categories:

```
public/img/
├── icons/          # SVG icons and small graphics
├── brands/         # Logos and brand assets
├── commons/        # Shared/reusable images
├── others/         # Page-specific or unique images
└── dummies/        # Temporary placeholder images
```

## File Naming Conventions

### Icons

- Format: `ic_{description}.svg`
- Examples: `ic_search.svg`, `ic_arrow_right.svg`, `ic_menu.svg`

### Logos and Brands

- Format: `logo_{brand}.{ext}`
- Examples: `logo_antikode.png`, `logo_partner.svg`

### Background Images

- Format: `bg_{purpose}.{ext}`
- Examples: `bg_default.jpg`, `bg_about.jpg`, `bg_hero.webp`

### General Images

- Format: `img_{description}.{ext}`
- Examples: `img_gallery_1.jpg`, `img_team_photo.webp`

## Asset Import System

Use the `src/assets` directory to organize imports. Assets are organized by category:

```ts
// src/assets/index.ts exports from:
// - bgs.ts: Background images
// - brands.ts: Brand logos
// - commons.ts: Common/shared images
// - dummies.ts: Placeholder/dummy images
// - icons.ts: Icon assets

// Usage in components:
import { bgDefault } from "@/assets"  // From dummies
import { antikodeLogo } from "@/assets"  // From brands
import { icMouse } from "@/assets"  // From icons
```

## Image Implementation Pattern

```tsx
import { bgDefault } from "@/assets"
import Image from "next/image"

export default function BackgroundSection() {
  return (
    <div className="relative aspect-[16/9] w-full">
      <Image
        src={bgDefault}
        alt="Section background"
        fill
        className="object-cover"
      />
    </div>
  )
}
```

## Figma Asset Workflow

1. **Download from Figma**: Always extract actual assets from Figma designs
2. **Optimize for web**: Use WebP, optimized JPEG/PNG formats
3. **Proper naming**: Follow naming conventions above
4. **Organize by category**: Place in appropriate `public/img/` subdirectory
5. **Update imports**: Add to `src/assets` for easy importing

## Image Optimization Guidelines

- **WebP preferred** for photographs and complex images
- **SVG preferred** for icons and simple graphics
- **PNG for images** requiring transparency
- **JPEG for photos** without transparency needs
- Compress images appropriately for web performance
