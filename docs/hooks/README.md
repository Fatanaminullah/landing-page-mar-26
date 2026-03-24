# Hooks Documentation

This documentation covers all custom React hooks in the `src/hooks` directory.

## Table of Contents

1. [Overview](#overview)
2. [Available Hooks](#available-hooks)
   - [useBreakpoint](#usebreakpoint)
   - [useDebounce](#usedebounce)
   - [useMousePosition](#usemouseposition)
   - [useScrollAnim](#usescrollanim)
   - [useScrollTracker](#usescrolltracker)
   - [useViewDatalayer](#useviewdatalayer)
3. [Usage Examples](#usage-examples)
4. [Best Practices](#best-practices)
5. [Dependencies](#dependencies)

---

## Overview

Custom React hooks that provide reusable stateful logic for common UI patterns and interactions. All hooks are TypeScript-enabled and follow React best practices.

**Location:** `src/hooks/`

**Key Features:**

- TypeScript support with proper typing
- Responsive design utilities
- Animation and scroll tracking
- Analytics integration
- Performance optimized

---

## Available Hooks

### useBreakpoint

**Location:** `src/hooks/useBreakpoint.ts`

Provides reactive Tailwind CSS breakpoint detection for responsive behavior.

**Returns:**

```typescript
{
  sm: boolean,   // >= 640px
  md: boolean,   // >= 768px
  lg: boolean,   // >= 1024px
  xl: boolean,   // >= 1280px
  xxl: boolean   // >= 1536px
}
```

**Dependencies:** `usehooks-ts`

**Usage:**

```tsx
import { useBreakpoint } from "@/hooks/useBreakpoint"

const ResponsiveComponent = () => {
  const { sm, md, lg, xl, xxl } = useBreakpoint()

  return (
    <div>
      {sm && <p>Small screen and up</p>}
      {md && <p>Medium screen and up</p>}
      {lg ? <DesktopNavigation /> : <MobileNavigation />}

      <div
        className={`grid ${
          xxl
            ? "grid-cols-4"
            : xl
              ? "grid-cols-3"
              : lg
                ? "grid-cols-2"
                : "grid-cols-1"
        }`}
      >
        {/* Responsive grid content */}
      </div>
    </div>
  )
}
```

**Use Cases:**

- Conditional rendering based on screen size
- Dynamic grid layouts
- Progressive enhancement
- Mobile/desktop navigation switching

---

### useDebounce

**Location:** `src/hooks/useDebounce.ts`

Debounces a value to prevent excessive updates during rapid changes.

**Parameters:**

- `value: T` - Value to debounce (generic type)
- `delay: number` - Debounce delay in milliseconds

**Returns:** `T` - Debounced value

**Usage:**

```tsx
import useDebounce from "@/hooks/useDebounce"
import { useState, useEffect } from "react"

const SearchComponent = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const debouncedSearchTerm = useDebounce(searchTerm, 500)
  const [results, setResults] = useState([])

  useEffect(() => {
    if (debouncedSearchTerm) {
      // API call only happens after user stops typing for 500ms
      searchAPI(debouncedSearchTerm).then(setResults)
    }
  }, [debouncedSearchTerm])

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {results.map((result) => (
          <li key={result.id}>{result.title}</li>
        ))}
      </ul>
    </div>
  )
}
```

**Use Cases:**

- Search input optimization
- API call throttling
- Form validation delays
- Resize event handling

---

### useMousePosition

**Location:** `src/hooks/useMousePosition.ts`

Tracks the current mouse cursor position relative to the viewport.

**Returns:**

```typescript
{
  x: number | null,  // X coordinate
  y: number | null   // Y coordinate
}
```

**Usage:**

```tsx
import { useMousePosition } from "@/hooks/useMousePosition"

const CustomCursor = () => {
  const { x, y } = useMousePosition()

  if (x === null || y === null) return null

  return (
    <div
      className="pointer-events-none fixed z-50 h-4 w-4 -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-red-500"
      style={{
        left: x,
        top: y,
      }}
    />
  )
}

const MouseFollower = () => {
  const { x, y } = useMousePosition()

  return (
    <div className="pointer-events-none fixed inset-0">
      <div
        className="absolute h-2 w-2 rounded-full bg-blue-500 transition-all duration-100"
        style={{
          transform: `translate(${x}px, ${y}px)`,
        }}
      />
    </div>
  )
}
```

**Use Cases:**

- Custom cursor effects
- Mouse followers
- Interactive hover states
- Cursor-based animations
- Tooltip positioning

---

### useScrollAnim

**Location:** `src/hooks/useScrollAnim.ts`

**Status:** Work in Progress - Not Ready for Production

Provides scroll-based animation utilities using Intersection Observer.

**Parameters:**

- `threshold?: number[]` - Intersection thresholds (default: `[0.25, 0.5, 0.75]`)
- `animation?: variants` - Animation variant (default: `"fadeIn"`)
- `triggerOnce?: boolean` - Trigger animation only once (default: `true`)

**Returns:**

```typescript
{
  ref: RefCallback<Element>,    // Ref to attach to element
  anim: (delay: number) => string,  // Animation class generator
  inView: boolean              // Whether element is in view
}
```

**Available Animations:**

- `fadeIn` - Opacity transition animation

**Usage:**

```tsx
import useScrollAnim from "@/hooks/useScrollAnim"

const AnimatedSection = () => {
  const { ref, anim, inView } = useScrollAnim([0.5], "fadeIn", true)

  return (
    <section ref={ref} className={anim(100)}>
      <h2>This content animates on scroll</h2>
      <p>Animation triggered when 50% visible</p>
    </section>
  )
}

// Multiple elements with different delays
const StaggeredAnimation = () => {
  const { ref, anim } = useScrollAnim()

  return (
    <div ref={ref} className="space-y-4">
      <div className={anim(100)}>First item</div>
      <div className={anim(200)}>Second item</div>
      <div className={anim(300)}>Third item</div>
    </div>
  )
}
```

**Note:** This hook is currently under development. Consider using the `Anim` component from `@/components/global/Anim` for production use.

---

### useScrollTracker

**Location:** `src/hooks/useScrollTracker.ts`

Tracks scroll percentage in quartiles (0%, 25%, 50%, 75%, 90%, 100%) when element comes into view.

**Returns:**

```typescript
{
  ref: RefCallback<Element>,           // Ref to attach to trigger element
  scrollPercentage: number,            // Current scroll percentage (0, 25, 50, 75, 90, 100)
  setScrollPercentage: (value: number) => void  // Manual setter
}
```

**Dependencies:** `react-intersection-observer`

**Usage:**

```tsx
import useScrollTracker from "@/hooks/useScrollTracker"

const ScrollProgress = () => {
  const { ref, scrollPercentage } = useScrollTracker()

  return (
    <div>
      <div ref={ref} className="h-screen">
        {/* Trigger element - when this comes into view, tracking starts */}
        <p>Scroll tracking starts when this is visible</p>
      </div>

      {/* Progress indicator */}
      <div className="fixed left-0 top-0 h-1 w-full bg-gray-200">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${scrollPercentage}%` }}
        />
      </div>

      {/* Milestone indicators */}
      <div className="fixed right-4 top-4 rounded bg-white p-2 shadow">
        Scroll: {scrollPercentage}%
      </div>
    </div>
  )
}

const ReadingProgress = () => {
  const { ref, scrollPercentage } = useScrollTracker()

  useEffect(() => {
    // Track reading progress for analytics
    if (scrollPercentage > 0) {
      analytics.track("content_scroll", {
        percentage: scrollPercentage,
        content_type: "article",
      })
    }
  }, [scrollPercentage])

  return (
    <article>
      <div ref={ref}>
        <h1>Article Title</h1>
        {/* Article content */}
      </div>
    </article>
  )
}
```

**Use Cases:**

- Reading progress indicators
- Scroll-based analytics
- Content engagement tracking
- Progress bars
- Milestone achievements

---

### useViewDatalayer

**Location:** `src/hooks/useViewDatalayer.ts`

Triggers a callback when an element comes into view, typically used for analytics tracking.

**Parameters:**

- `cb: () => void` - Callback function to execute when in view
- `options?: IntersectionOptions` - Intersection observer options
  - Default: `{ threshold: 0.5, triggerOnce: false }`

**Returns:**

```typescript
{
  ref: RefCallback<Element>,  // Ref to attach to element
  inView: boolean            // Whether element is currently in view
}
```

**Dependencies:** `react-intersection-observer`

**Usage:**

```tsx
import useViewDatalayer from "@/hooks/useViewDatalayer"

const AnalyticsSection = () => {
  const { ref, inView } = useViewDatalayer(
    () => {
      // Track section view
      gtag("event", "section_view", {
        section_name: "hero",
        page_title: document.title,
      })
    },
    { threshold: 0.5, triggerOnce: true }
  )

  return (
    <section ref={ref} className="h-screen">
      <h1>Hero Section</h1>
      {inView && <p>Currently visible to user</p>}
    </section>
  )
}

const ProductView = ({ product }) => {
  const { ref } = useViewDatalayer(
    () => {
      // E-commerce tracking
      dataLayer.push({
        event: "view_item",
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        value: product.price,
      })
    },
    { threshold: 0.8, triggerOnce: true }
  )

  return (
    <div ref={ref} className="product-card">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
    </div>
  )
}

const ContentEngagement = () => {
  const { ref: section1Ref } = useViewDatalayer(() => {
    console.log("Section 1 viewed")
  })

  const { ref: section2Ref } = useViewDatalayer(
    () => {
      console.log("Section 2 viewed")
    },
    { threshold: 0.3 }
  )

  return (
    <div>
      <section ref={section1Ref}>Section 1</section>
      <section ref={section2Ref}>Section 2</section>
    </div>
  )
}
```

**Use Cases:**

- Google Analytics event tracking
- E-commerce product view tracking
- Content engagement measurement
- A/B testing view tracking
- User behavior analysis

---

## Usage Examples

### Responsive Layout with Multiple Hooks

```tsx
import { useBreakpoint } from "@/hooks/useBreakpoint"
import { useMousePosition } from "@/hooks/useMousePosition"
import useViewDatalayer from "@/hooks/useViewDatalayer"

const ResponsiveInteractiveSection = () => {
  const { md, lg } = useBreakpoint()
  const { x, y } = useMousePosition()

  const { ref } = useViewDatalayer(() => {
    analytics.track("section_viewed", {
      section: "interactive_demo",
      device_type: md ? "desktop" : "mobile",
    })
  })

  return (
    <section ref={ref} className="relative min-h-screen">
      {/* Desktop mouse follower */}
      {lg && x && y && (
        <div
          className="pointer-events-none fixed z-10 h-8 w-8 rounded-full bg-blue-500"
          style={{
            left: x - 16,
            top: y - 16,
            transition: "all 0.1s ease-out",
          }}
        />
      )}

      {/* Responsive content */}
      <div className={`container mx-auto ${md ? "py-20" : "py-10"}`}>
        <h2 className={md ? "text-4xl" : "text-2xl"}>Interactive Section</h2>

        {lg ? <DesktopLayout /> : md ? <TabletLayout /> : <MobileLayout />}
      </div>
    </section>
  )
}
```

### Search with Debounce and Analytics

```tsx
import useDebounce from "@/hooks/useDebounce"
import useViewDatalayer from "@/hooks/useViewDatalayer"
import { useState, useEffect } from "react"

const SmartSearch = () => {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const debouncedQuery = useDebounce(query, 300)

  const { ref } = useViewDatalayer(() => {
    analytics.track("search_widget_viewed")
  })

  useEffect(() => {
    if (debouncedQuery.length > 2) {
      performSearch(debouncedQuery).then(setResults)

      // Track search
      analytics.track("search_performed", {
        query: debouncedQuery,
        results_count: results.length,
      })
    }
  }, [debouncedQuery])

  return (
    <div ref={ref} className="search-widget">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full rounded-lg border px-4 py-2"
      />

      {results.length > 0 && (
        <ul className="mt-2 rounded-lg border bg-white shadow-lg">
          {results.map((result) => (
            <li key={result.id} className="px-4 py-2 hover:bg-gray-50">
              {result.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

### Scroll Progress with Multiple Trackers

```tsx
import useScrollTracker from "@/hooks/useScrollTracker"
import { useBreakpoint } from "@/hooks/useBreakpoint"

const ArticleWithProgress = () => {
  const { md } = useBreakpoint()
  const { ref, scrollPercentage } = useScrollTracker()

  return (
    <article className="mx-auto max-w-4xl">
      {/* Progress indicator - only on desktop */}
      {md && (
        <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-200">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${scrollPercentage}%` }}
          />
        </div>
      )}

      {/* Article content */}
      <div ref={ref}>
        <h1>Long Article Title</h1>
        <div className="prose prose-lg">{/* Long article content */}</div>
      </div>

      {/* Reading milestones */}
      {scrollPercentage >= 25 && (
        <div className="fixed bottom-4 right-4 rounded bg-green-500 px-3 py-1 text-white">
          25% read
        </div>
      )}

      {scrollPercentage >= 75 && (
        <div className="fixed bottom-4 left-4 rounded bg-blue-500 px-3 py-1 text-white">
          Almost done!
        </div>
      )}
    </article>
  )
}
```

---

## Best Practices

### Performance

1. **Debounce Expensive Operations**: Use `useDebounce` for API calls and heavy computations

   ```tsx
   const debouncedValue = useDebounce(expensiveValue, 500)
   ```

2. **Conditional Hook Usage**: Conditionally apply hooks based on screen size

   ```tsx
   const { lg } = useBreakpoint()
   const mousePos = lg ? useMousePosition() : { x: null, y: null }
   ```

3. **Cleanup Event Listeners**: Hooks automatically handle cleanup, but be aware of dependencies

   ```tsx
   // Good - hooks handle cleanup automatically
   const { x, y } = useMousePosition()

   // Avoid manual event listeners when hooks are available
   ```

### Analytics Integration

1. **Structured Event Tracking**: Use consistent event naming with `useViewDatalayer`

   ```tsx
   const trackSectionView = () => {
     analytics.track("section_viewed", {
       section_name: "hero",
       page_path: window.location.pathname,
       timestamp: Date.now(),
     })
   }
   ```

2. **Privacy Considerations**: Respect user privacy settings
   ```tsx
   const { ref } = useViewDatalayer(() => {
     if (userConsent.analytics) {
       trackEvent()
     }
   })
   ```

### Responsive Design

1. **Mobile-First Approach**: Design for mobile, enhance for desktop

   ```tsx
   const { md, lg } = useBreakpoint()

   return (
     <div>
       {/* Mobile layout by default */}
       <MobileComponent />

       {/* Progressive enhancement */}
       {md && <TabletEnhancements />}
       {lg && <DesktopFeatures />}
     </div>
   )
   ```

2. **Performance on Mobile**: Disable expensive features on smaller screens
   ```tsx
   const { lg } = useBreakpoint()
   const mousePosition = lg ? useMousePosition() : null
   ```

### Error Handling

1. **Null Checks**: Always check for null values

   ```tsx
   const { x, y } = useMousePosition()

   if (x === null || y === null) {
     return <div>Loading cursor...</div>
   }
   ```

2. **Graceful Degradation**: Provide fallbacks when hooks fail

   ```tsx
   const { sm, md, lg } = useBreakpoint()

   // Fallback to medium breakpoint behavior
   const isMobile = sm !== undefined ? !md : window.innerWidth < 768
   ```

---

## Dependencies

### Required Dependencies

```bash
# Core dependencies (usually already installed)
npm install react

# For useBreakpoint
npm install usehooks-ts

# For useScrollTracker and useViewDatalayer
npm install react-intersection-observer
```

### Optional Dependencies

```bash
# For analytics integration
npm install @types/gtag  # For Google Analytics
```

### Installation

```bash
# Install all required dependencies
npm install usehooks-ts react-intersection-observer
```

### Usage in Project

```tsx
// Import hooks from the hooks directory
import { useBreakpoint } from "@/hooks/useBreakpoint"
import useDebounce from "@/hooks/useDebounce"
import { useMousePosition } from "@/hooks/useMousePosition"
import useScrollTracker from "@/hooks/useScrollTracker"
import useViewDatalayer from "@/hooks/useViewDatalayer"
// Note: useScrollAnim is work in progress
```

This collection of custom hooks provides a solid foundation for building responsive, interactive, and analytics-enabled React applications.
