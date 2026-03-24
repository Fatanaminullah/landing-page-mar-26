# Anti Components Documentation

This documentation covers all custom components in the `src/components/anti` and `src/components/global` directories.

## Table of Contents

1. [Global Components](#global-components)
   - [Anim](#anim)
2. [Anti Components](#anti-components)
   - [Background](#background)
   - [Breadcrumbs](#breadcrumbs)
   - [CountUp](#countup)
   - [Cursor](#cursor)
   - [Link](#link)
   - [Marquee](#marquee)
   - [Timeline](#timeline)
3. [Card Components](#card-components)
   - [ElevatedCard](#elevatedcard)
   - [BoxlessCard](#boxlesscard)
   - [OverlayCard](#overlaycard)
   - [OutlineCard](#outlinecard)
4. [Cover Components](#cover-components)
   - [Cover](#cover)
   - [ScrollHint Components](#scrollhint-components)
5. [Header Components](#header-components)
   - [Navbar](#navbar)
6. [Swiper Components](#swiper-components)
   - [SwiperHoverNavigation](#swiperhovernavigation)
   - [SwiperCursorNavigation](#swipercursornavigation)
   - [useSwiperNav Hook](#useswipernavhook)

---

## Global Components

### Anim

A versatile animation wrapper component built on top of **GSAP** that provides smooth entrance animations for any content with scroll-triggered animations.

**Location:** `src/components/global/Anim.tsx`

**Props:**

- `delay?: number` - Animation delay in milliseconds (default: 0)
- `cascade?: boolean` - Whether to animate children in sequence (default: true)
- `variant?: AnimationVariant` - Animation type (default: "fadeInUp")
- `fraction?: number` - Intersection threshold (default: 0.01)
- `damping?: number` - Damping for cascade animations (default: 0.1)
- `duration?: number` - Animation duration in seconds (default: 0.6)
- `triggerOnce?: boolean` - Whether to trigger animation only once (default: true)
- `childClassName?: string` - CSS class for child elements
- `childStyle?: React.CSSProperties` - Inline styles for child elements
- `className?: string` - CSS class for the wrapper
- `children: React.ReactNode` - Content to animate

**Available Animation Variants:**

- `fadeInUp` - Fades in while moving up from below
- `slideInUp` - Slides up from completely below viewport
- `fadeInRight` - Fades in while moving from left
- `fadeInLeft` - Fades in while moving from right
- `fadeInDown` - Fades in while moving down from above
- `slideInDown` - Slides down from completely above viewport
- `slideInLeft` - Slides in from right side
- `slideInRight` - Slides in from left side
- `zoomIn` - Zooms in from larger scale
- `zoomOut` - Zooms in from smaller scale
- `fadeOutRight` - Fades out while moving right
- `revealBlockInUp` - Reveals content with clip-path animation

**Usage:**

```tsx
import Anim from "@/components/global/Anim"

// Basic usage
<Anim>
  <h1>This will fade in from bottom</h1>
</Anim>

// Custom animation with delay
<Anim variant="zoomIn" delay={200}>
  <div>Zooms in after 200ms</div>
</Anim>

// Slide up animation with overflow hidden wrapper
<Anim variant="slideInUp" className="overflow-hidden">
  <p>Slides up from bottom</p>
</Anim>

// Cascade animation for multiple children
<Anim variant="fadeInUp" cascade={true} damping={0.2}>
  <div>First item</div>
  <div>Second item</div>
  <div>Third item</div>
</Anim>

// Custom duration and trigger settings
<Anim
  variant="slideInLeft"
  duration={1.2}
  triggerOnce={false}
  fraction={0.3}
>
  <div>Custom animation settings</div>
</Anim>
```

**Features:**

- Server-side rendering safe
- Multiple animation presets
- Automatic overflow handling for slide animations
- Cascade animations for multiple children
- ScrollTrigger integration for scroll-based animations
- GSAP-powered smooth animations
- Intersection observer integration
- Customizable timing and easing

---

## Anti Components

### Background

A responsive background image component that supports different images for mobile and desktop views.

**Location:** `src/components/anti/background.tsx`

**Props:**

- `alt: string` - Alt text for the image
- `bg: string | StaticImport` - Background image for desktop
- `bgMobile?: string | StaticImport` - Optional mobile background image
- `className?: string` - Additional CSS classes

**Usage:**

```tsx
import Background from "@/components/anti/background"
import { bgDefault } from "@/assets"

// Basic usage
<Background
  alt="Hero background"
  bg={bgDefault}
/>

// With different mobile image
<Background
  alt="Hero background"
  bg={desktopImage}
  bgMobile={mobileImage}
  className="opacity-80"
/>
```

**Features:**

- Responsive image switching
- Zoom animation on load
- Absolute positioning for overlay use
- Next.js Image optimization
- Media query detection

---

### Breadcrumbs

A breadcrumb navigation component with SEO-friendly structured data.

**Location:** `src/components/anti/breadcrumbs.tsx`

**Props:**

- `paths: Array<{label: string, href?: string}>` - Breadcrumb items
- `className?: string` - Additional CSS classes
- Standard HTML div attributes

**Usage:**

```tsx
import Breadcrumbs from "@/components/anti/breadcrumbs"
;<Breadcrumbs
  paths={[
    { label: "Products", href: "/products" },
    { label: "Laptops", href: "/products/laptops" },
    { label: "MacBook Pro" }, // Current page (no href)
  ]}
/>
```

**Features:**

- Automatic JSON-LD structured data for SEO
- Home link always included
- Current pathname detection
- Separators between items
- Container wrapper with margin

---

### CountUp

A count-up animation component (currently commented out, requires additional dependencies).

**Location:** `src/components/anti/countup.tsx`

**Dependencies Required:**

- `react-intersection-observer`
- `react-countup`

**Commented Implementation:**

```tsx
// When dependencies are installed:
<CounUpInView end={1000} duration={2.5} separator="," />
```

---

### Cursor

A custom cursor component with smooth following animation and hover states.

**Location:** `src/components/anti/cursor.tsx`

**Status:** Work in Progress

**Props:**

- `children?: React.ReactNode` - Content to display inside cursor

**Usage:**

```tsx
import { Cursor } from "@/components/anti/cursor"
import { useCursorStore } from "@/store/cursor"

// In your component
const { setIsHovered } = useCursorStore()

<div
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
>
  Hover me
</div>

// Cursor renders globally
<Cursor>
  Next
</Cursor>
```

**Features:**

- GSAP-powered smooth animation
- Zustand state management
- Size changes on hover
- Hidden on mobile devices
- Follows mouse with delay

---

### Link

An enhanced Next.js Link component that handles external URLs automatically.

**Location:** `src/components/anti/link.tsx`

**Props:**

- Same as Next.js Link component
- `href: string | UrlObject` - Link destination
- `target?: string` - Link target

**Usage:**

```tsx
import { Link } from "@/components/anti/link"

// Internal link
<Link href="/about">About Us</Link>

// External link (automatically opens in new tab)
<Link href="https://google.com">Google</Link>

// Internal link with SITE_URL prefix
<Link href="/products">Products</Link>
```

**Features:**

- Automatic external link detection
- SITE_URL prefix for internal links
- Target="\_blank" for external links
- Same API as Next.js Link

---

### Marquee

A horizontal scrolling marquee component with seamless looping animation.

**Location:** `src/components/anti/marquee.tsx`

**Props:**

- `children: React.ReactNode` - Content to scroll
- `className?: string` - Additional CSS classes
- Standard HTML div attributes

**Usage:**

```tsx
import { Marquee } from "@/components/anti/marquee"
;<Marquee className="py-4">
  <span className="mx-8">Breaking News Item 1</span>
  <span className="mx-8">Breaking News Item 2</span>
  <span className="mx-8">Breaking News Item 3</span>
</Marquee>
```

**Features:**

- CSS animation-based scrolling
- Seamless loop with duplicate content
- Customizable speed via CSS variables
- Horizontal scroll direction
- Gap between items

---

### Timeline

A vertical timeline component with dots and connecting lines.

**Location:** `src/components/anti/timeline.tsx`

**Components:**

- `Timeline` - Main container
- `TimelineItem` - Individual timeline entry

**Props:**

**Timeline:**

- `children: React.ReactNode` - TimelineItem components

**TimelineItem:**

- `children: React.ReactNode` - Content for the timeline item
- `className?: string` - Additional CSS classes

**Usage:**

```tsx
import { Timeline, TimelineItem } from "@/components/anti/timeline"
;<Timeline>
  <TimelineItem>
    <div className="ml-4">
      <h3>2023 - Company Founded</h3>
      <p>Started our journey in tech innovation.</p>
    </div>
  </TimelineItem>

  <TimelineItem>
    <div className="ml-4">
      <h3>2024 - First Product Launch</h3>
      <p>Launched our flagship product.</p>
    </div>
  </TimelineItem>
</Timeline>
```

**Features:**

- Automatic connecting lines
- Circular timeline dots
- Responsive design
- Proper spacing between items
- Hide connecting lines for first/last items

---

## Card Components

All card components share a similar API with compound component pattern (Card.Image, Card.Content).

### ElevatedCard

A card with shadow and border for elevated appearance.

**Location:** `src/components/anti/cards/elevated.tsx`

**Components:**

- `ElevatedCard` - Main container
- `ElevatedCard.Image` - Image section
- `ElevatedCard.Content` - Content section

**Usage:**

```tsx
import { ElevatedCard } from "@/components/anti/cards/elevated"
;<ElevatedCard>
  <ElevatedCard.Image img={productImage} alt="Product image" />
  <ElevatedCard.Content
    label="FEATURED"
    title="Product Name"
    text="Product description here..."
  >
    <Button>Learn More</Button>
  </ElevatedCard.Content>
</ElevatedCard>
```

**Features:**

- Shadow and border styling
- Rounded corners
- 16:9 aspect ratio images
- Structured content layout

---

### BoxlessCard

A minimal card without borders or shadows.

**Location:** `src/components/anti/cards/boxless.tsx`

**Usage:**

```tsx
import { BoxlessCard } from "@/components/anti/cards/boxless"
;<BoxlessCard>
  <BoxlessCard.Image img={blogImage} alt="Blog post image" className="mb-4" />
  <BoxlessCard.Content
    label="BLOG POST"
    title="How to Build Better UIs"
    text="Learn the fundamentals of great UI design..."
  />
</BoxlessCard>
```

**Features:**

- Clean, minimal design
- No shadows or borders
- Rounded image corners
- Flexible spacing

---

### OverlayCard

A card with content overlaid on the image.

**Location:** `src/components/anti/cards/overlay.tsx`

**Usage:**

```tsx
import { OverlayCard } from "@/components/anti/cards/overlay"
;<OverlayCard>
  <OverlayCard.Image img={heroImage} alt="Hero image" />
  <OverlayCard.Content
    label="FEATURED"
    title="Amazing Product"
    text="Discover something incredible..."
  />
</OverlayCard>
```

**Features:**

- 2:3 aspect ratio
- Gradient overlay from bottom
- Dark theme content
- Cursor pointer on hover
- Content positioned at bottom

---

### OutlineCard

A card with a simple border outline.

**Location:** `src/components/anti/cards/outline.tsx`

**Usage:**

```tsx
import { OutlineCard } from "@/components/anti/cards/outline"
;<OutlineCard>
  <OutlineCard.Image img={serviceImage} alt="Service image" />
  <OutlineCard.Content
    label="SERVICE"
    title="Web Development"
    text="Professional web development services..."
  />
</OutlineCard>
```

**Features:**

- Simple border styling
- Structured content padding
- 16:9 aspect ratio images
- Clean typography hierarchy

### Card Types Reference

**Common Props for Card Images:**

- `img?: StaticImageData | string | null` - Image source
- `alt: string` - Alt text for accessibility
- `className?: string` - Additional CSS classes

**Common Props for Card Content:**

- `label?: string` - Small label/category text
- `title?: string` - Main heading
- `text?: string` - Description text
- `children?: React.ReactNode` - Additional content
- `className?: string` - Additional CSS classes

---

## Cover Components

### Cover

A hero/cover section component with background image and content overlay.

**Location:** `src/components/anti/cover/cover.tsx`

**Components:**

- `Cover` - Main container
- `Cover.Image` - Background image
- `Cover.Wrapper` - Content container
- `Cover.Content` - Text content

**Props:**

**Cover:**

- `scrollHint?: "mouse" | "general"` - Type of scroll hint to show
- `className?: string` - Additional CSS classes

**Cover.Image:**

- `bg: string | StaticImport` - Background image
- `bgMobile?: string | StaticImport` - Mobile background image

**Cover.Content:**

- `label?: string` - Small label text
- `title?: string` - Main heading
- `text?: string` - Description text
- `isUsingH1?: boolean` - Whether to use h1 tag (default: h2)

**Usage:**

```tsx
import { Cover } from "@/components/anti/cover/cover"
;<Cover scrollHint="mouse">
  <Cover.Image bg={heroImage} bgMobile={heroMobileImage} />
  <Cover.Wrapper>
    <Cover.Content
      label="WELCOME"
      title="Build Amazing Things"
      text="Create beautiful, performant web applications with our tools."
      isUsingH1={true}
    >
      <Button size="lg">Get Started</Button>
    </Cover.Content>
  </Cover.Wrapper>
</Cover>
```

**Features:**

- Responsive aspect ratios (1:2 mobile, 16:9 desktop)
- Background blur overlay for content readability
- Optional scroll hint animations
- Animated content with Anim component
- Container-based responsive layout

### ScrollHint Components

**ScrollHintGeneral** (`src/components/anti/cover/scroll-hint/general.tsx`):

- Animated vertical line with "DIVE DEEPER" text
- Smooth loading line animation

**ScrollHintMouse** (`src/components/anti/cover/scroll-hint/mouse.tsx`):

- Mouse icon with animated scroll indicator
- "Scroll Down" text label
- Requires mouse icon asset

---

## Header Components

### Navbar

A responsive navigation header with mobile menu support.

**Location:** `src/components/anti/header/navbar.tsx`

**Usage:**

```tsx
import Navbar from "@/components/anti/header/navbar"

// Usually placed in layout
;<Navbar />
```

**Features:**

- Fixed positioning at top
- Mobile hamburger menu
- Navigation menu with dropdowns
- Brand logo/name
- Responsive design
- State management integration

**Note:** Requires menu items configuration and proper routing setup.

---

## Swiper Components

### SwiperHoverNavigation

Navigation controls that appear on hover for Swiper carousel.

**Location:** `src/components/anti/swiper/navigation/hover/index.tsx`

**Props:**

- `swiperRef: RefObject<SwiperRef>` - Reference to Swiper instance
- `isHovered?: boolean` - Whether navigation is visible (default: true)

**Usage:**

```tsx
import { SwiperHoverNavigation } from "@/components/anti/swiper/navigation/hover"
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"

const { swiperRef } = useSwiperNav()

<div onMouseEnter={() => setIsHovered(true)}>
  <Swiper ref={swiperRef}>
    {/* slides */}
  </Swiper>
  <SwiperHoverNavigation swiperRef={swiperRef} isHovered={isHovered} />
</div>
```

**Features:**

- Left/right arrow buttons
- Automatic disable at start/end
- Hover-based visibility
- Responsive positioning
- Circular button design

---

### SwiperCursorNavigation

Cursor-based navigation for Swiper with invisible hover areas.

**Location:** `src/components/anti/swiper/navigation/cursor/index.tsx`

**Status:** Work in Progress

**Props:**

- `swiperRef: RefObject<SwiperRef>` - Reference to Swiper instance

**Usage:**

```tsx
import SwiperCursorNavigation from "@/components/anti/swiper/navigation/cursor"
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"

const { swiperRef } = useSwiperNav()

<div>
  <Swiper ref={swiperRef}>
    {/* slides */}
  </Swiper>
  <SwiperCursorNavigation swiperRef={swiperRef} />
</div>
```

**Features:**

- Invisible hover areas on left/right
- Custom cursor with direction text
- Automatic disable at boundaries
- Integration with cursor store

---

### useSwiperNav Hook

A custom hook for managing Swiper navigation state.

**Location:** `src/components/anti/swiper/hooks/useSwiperNav.tsx`

**Returns:**

- `swiperRef: RefObject<SwiperRef>` - Swiper reference
- `handlePrev: () => void` - Go to previous slide
- `handleNext: () => void` - Go to next slide
- `index: number` - Current slide index
- `setIndex: (index: number) => void` - Set slide index

**Usage:**

```tsx
import { useSwiperNav } from "@/components/anti/swiper/hooks/useSwiperNav"

const { swiperRef, handlePrev, handleNext, index } = useSwiperNav()

<div>
  <button onClick={handlePrev}>Previous</button>
  <button onClick={handleNext}>Next</button>
  <span>Slide {index + 1}</span>

  <Swiper ref={swiperRef}>
    {/* slides */}
  </Swiper>
</div>
```

---

## Installation & Dependencies

### Required Dependencies

```bash
# Core dependencies
npm install next react react-dom
npm install tailwindcss
npm install class-variance-authority clsx tailwind-merge
npm install gsap
npm install gsap
npm install zustand
npm install usehooks-ts

# For specific components
npm install swiper # For swiper components
npm install react-intersection-observer react-countup # For countup
npm install lucide-react react-icons # For icons
```

### Usage Notes

1. **Styling**: All components use Tailwind CSS and assume your project has Tailwind configured.

2. **Assets**: Components reference assets from `@/assets`. Ensure you have the required image assets.

3. **Store**: Some components use Zustand stores (`@/store/cursor`, `@/store/general`). Set up these stores as needed.

4. **Animations**: GSAP animations are configured in the Anim component. Use the `variant` prop to select animation types.

5. **Utils**: Components use utility functions from `@/lib/utils`. Ensure the `cn` function is available.

6. **Responsive**: Most components are responsive by default with mobile-first approach.

This documentation covers all the custom components in your Anti component library. Each component is designed to be reusable, accessible, and performant.
