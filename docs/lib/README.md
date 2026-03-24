# Library Functions Documentation

This documentation covers all utility functions, constants, types, and services in the `src/lib` directory.

## Table of Contents

1. [Utils](#utils) - Core utility functions
2. [Constants](#constants) - Environment and configuration constants
3. [Keyframes](#keyframes) - Animation keyframes for motion components
4. [Metadata](#metadata) - SEO and metadata utilities
5. [APIs](#apis) - API service functions
6. [Error Handling](#error-handling) - Custom error handling and Sentry integration
7. [Types](#types) - TypeScript type definitions
8. [Queries](#queries) - Query utilities (placeholder)

---

## Utils

**Location:** `src/lib/utils.ts`

Core utility functions for styling, DOM manipulation, SEO, A/B testing, and more.

### Styling

#### `cn(...inputs: ClassValue[])`

Combines and merges Tailwind CSS classes using `clsx` and `tailwind-merge`.

**Parameters:**

- `inputs: ClassValue[]` - Array of class values to combine

**Returns:** `string` - Merged CSS classes

**Usage:**

```tsx
import { cn } from "@/lib/utils"

// Basic usage
<div className={cn("px-4 py-2", "text-center", isActive && "bg-blue-500")} />

// Conditional classes
<button className={cn(
  "btn",
  variant === "primary" && "btn-primary",
  size === "lg" && "btn-lg"
)} />
```

### DOM Manipulation

#### `scrollToElement(id: string, offset?: number)`

Smoothly scrolls to an element with the specified ID.

**Parameters:**

- `id: string` - Element ID to scroll to
- `offset?: number` - Offset in pixels from the top (default: 0)

**Usage:**

```tsx
import { scrollToElement } from "@/lib/utils"

// Scroll to element
scrollToElement("about-section")

// Scroll with offset for fixed header
scrollToElement("contact", 80)
```

#### `convertToSlug(text: string)`

Converts text to a URL-friendly slug format.

**Parameters:**

- `text: string` - Text to convert

**Returns:** `string` - Slug format text

**Usage:**

```tsx
import { convertToSlug } from "@/lib/utils"

convertToSlug("Hello World!") // "hello-world"
convertToSlug("React & Next.js") // "react-nextjs"
```

### SEO & Metadata

#### `YoastSeoToMetadata(data: YoastSeoProp)`

Converts Yoast SEO data to Next.js metadata format.

**Parameters:**

- `data: YoastSeoProp` - Yoast SEO data object

**Returns:** `Metadata` - Next.js metadata object

**Usage:**

```tsx
import { YoastSeoToMetadata } from "@/lib/utils"

const metadata = YoastSeoToMetadata({
  title: "Page Title",
  metaDesc: "Page description",
  canonical: "https://example.com/page",
  // ... other Yoast fields
})
```

#### `generateMetadataSeo(data: Metadata)`

Generates SEO metadata by merging with base metadata and handling environment-specific rules.

**Parameters:**

- `data: Metadata` - Metadata to merge

**Returns:** `Metadata` - Complete metadata object

**Usage:**

```tsx
import { generateMetadataSeo } from "@/lib/utils"

export const metadata = generateMetadataSeo({
  title: "About Us",
  description: "Learn more about our company",
})
```

### A/B Testing

#### `generateIdentifier()`

Generates a random unique identifier for A/B testing.

**Returns:** `string` - Random identifier

#### `hashIdentifier(identifier: string)`

Creates a hash from an identifier for consistent group assignment.

**Parameters:**

- `identifier: string` - Identifier to hash

**Returns:** `number` - Hash value

#### `assignGroup(identifier: string)`

Assigns a user to an A/B testing group based on their identifier.

**Parameters:**

- `identifier: string` - User identifier

**Returns:** `"A" | "B" | "C" | "D"` - Assigned group

#### `getUserIdentifier()`

Gets or creates a user identifier for A/B testing from cookies.

**Returns:** `string` - User identifier with group

**Usage:**

```tsx
import { getUserIdentifier, assignGroup } from "@/lib/utils"

const userIdentifier = getUserIdentifier()
const group = assignGroup(userIdentifier)

// Show different content based on group
if (group === "A") {
  return <ComponentA />
} else {
  return <ComponentB />
}
```

### Cookie Management

#### `setCookie(name: string, value: string, days: number)`

Sets a browser cookie with expiration.

**Parameters:**

- `name: string` - Cookie name
- `value: string` - Cookie value
- `days: number` - Expiration days

#### `getCookie(name: string)`

Gets a cookie value by name.

**Parameters:**

- `name: string` - Cookie name

**Returns:** `string | null` - Cookie value or null

**Usage:**

```tsx
import { setCookie, getCookie } from "@/lib/utils"

// Set cookie
setCookie("user_preference", "dark_mode", 30)

// Get cookie
const preference = getCookie("user_preference")
```

### Analytics

#### `sendGTMEvent(eventName: string, event: any)`

Sends events to Google Tag Manager with A/B testing variant support.

**Parameters:**

- `eventName: string` - Event name
- `event: any` - Event data object

**Usage:**

```tsx
import { sendGTMEvent } from "@/lib/utils"

// Track button click
sendGTMEvent("button_click", {
  button_name: "hero_cta",
  section: "hero",
})

// Track with experience variant
sendGTMEvent("page_view", {
  experience_variant: "homepage", // Will become "homepage-vA" or "homepage-vB"
  page_title: "Home",
})
```

### Object Utilities

#### `objectToQueryString(object: Record<string, any>)`

Converts an object to URL query string format.

**Parameters:**

- `object: Record<string, any>` - Object to convert

**Returns:** `string` - Query string

**Usage:**

```tsx
import { objectToQueryString } from "@/lib/utils"

const params = {
  page: 1,
  limit: 10,
  sort: "date",
}

const queryString = objectToQueryString(params)
// Result: "page=1&limit=10&sort=date"
```

---

## Constants

**Location:** `src/lib/constants.ts`

Environment and configuration constants used throughout the application.

### Environment Variables

#### `SITE_URL`

- **Type:** `string`
- **Description:** Website base URL from environment variables
- **Usage:** Used for canonical URLs, OpenGraph, and API endpoints

#### `API_URL`

- **Type:** `string`
- **Description:** API base URL from environment variables
- **Usage:** Used for server-side API calls

#### `ENVIRONMENT`

- **Type:** `string`
- **Description:** Current environment (development, staging, production)
- **Default:** `"development"`

### A/B Testing

#### `AB_COOKIE_NAME`

- **Type:** `string`
- **Value:** `"_ab"`
- **Description:** Cookie name for storing A/B testing identifiers

#### `AB_TESTING_ENABLED`

- **Type:** `boolean`
- **Description:** Whether A/B testing is enabled
- **Source:** `process.env.AB_TESTING_ENABLED`

**Usage:**

```tsx
import { SITE_URL, ENVIRONMENT, AB_TESTING_ENABLED } from "@/lib/constants"

// Use in metadata
const canonical = `${SITE_URL}/about`

// Environment-specific behavior
if (ENVIRONMENT === "production") {
  // Production-only code
}

// A/B testing check
if (AB_TESTING_ENABLED) {
  // Show A/B testing variants
}
```

---

## Keyframes

**Location:** `src/lib/keyframes.ts`

Animation keyframes for use with GSAP animations in the Anim component.

**Note:** The Anim component now uses GSAP with predefined animation variants instead of custom keyframes. The keyframes file may be deprecated in favor of the built-in GSAP animation system.

### Available Animations

The Anim component provides the following animation variants:

#### `fadeInUp`

Fades in element while moving it up from below.

- **From:** `opacity: 0, y: 10`
- **To:** `opacity: 1, y: 0`

#### `fadeInDown`

Fades in element while moving it down from above.

- **From:** `opacity: 0, y: -10`
- **To:** `opacity: 1, y: 0`

#### `slideInUp`

Slides element up from completely below the viewport.

- **From:** `opacity: 0, y: "100%"`
- **To:** `opacity: 1, y: "0%"`

#### `zoomIn`

Zoom-in effect from larger scale.

- **From:** `opacity: 0, scale: 1.2`
- **To:** `opacity: 1, scale: 1`

**Usage:**

```tsx
import Anim from "@/components/global/Anim"

// Use with Anim component
<Anim variant="fadeInUp">
  <h1>Animated Title</h1>
</Anim>

<Anim variant="slideInUp" className="overflow-hidden">
  <p>Sliding content</p>
</Anim>

<Anim variant="zoomIn">
  <img src="..." alt="Zooming image" />
</Anim>
```

---

## Metadata

**Location:** `src/lib/metadata.ts`

Base metadata configuration for SEO and social sharing.

### `baseMetadata`

Base metadata object that serves as the foundation for all pages.

**Properties:**

- `metadataBase` - Base URL for relative paths
- `title` - Default title and template
- `description` - Base description
- `openGraph` - OpenGraph configuration for social sharing
- `twitter` - Twitter card configuration
- `icons` - Favicon and app icons
- `authors` - Content authors
- `robots` - Search engine indexing rules

**Configuration Required:**

```tsx
// Update these variables in metadata.ts
const title = "Your Site Name"
const description = "Your site description"
```

**Usage:**

```tsx
import { baseMetadata } from "@/lib/metadata"
import { generateMetadataSeo } from "@/lib/utils"

// Use as base for page metadata
export const metadata = generateMetadataSeo({
  title: "About Us",
  description: "Learn about our company",
})
```

**Features:**

- Template-based titles (`Site Name | Page Title`)
- Environment-specific robots meta (noindex in non-production)
- Rich link previews with custom image
- Twitter Card support
- Multiple favicon formats

---

## APIs

**Location:** `src/lib/apis.ts`

API service functions for server-side data fetching (SSG/ISR).

### Core Function

#### `fetchAPI(path: string, method: string, lang: Locales, body?: BodyInit)`

Internal function for making API requests with proper headers and error handling.

**Parameters:**

- `path: string` - API endpoint path
- `method: string` - HTTP method
- `lang: Locales` - Language/locale for requests
- `body?: BodyInit` - Request body (optional)

### Page APIs

#### `getPages(lang?: Locales)`

Fetches all pages from the API.

**Parameters:**

- `lang?: Locales` - Language locale (default: "en")

**Returns:** `Promise<DataPage>` - Page data

#### `getPage(page: string, lang?: Locales)`

Fetches a specific page by slug.

**Parameters:**

- `page: string` - Page slug
- `lang?: Locales` - Language locale (default: "en")

**Returns:** `Promise<DataPage>` - Page data

### Content APIs

#### `getCategoriesByType(type: string, lang?: Locales)`

Fetches categories filtered by type.

**Parameters:**

- `type: string` - Category type
- `lang?: Locales` - Language locale (default: "en")

#### `getPostsByType(type: string, queries?: object, lang?: Locales)`

Fetches posts filtered by type with optional query parameters.

**Parameters:**

- `type: string` - Post type
- `queries?: object` - Query parameters:
  - `direction?: "asc" | "desc"` - Sort direction
  - `featured?: number` - Featured posts filter
  - `field?: string` - Sort field
  - `load?: number` - Number of posts to load
  - `page?: number` - Page number for pagination
  - `shouldPaginate?: number` - Enable pagination
- `lang?: Locales` - Language locale (default: "en")

#### `getPost(slug: string, lang?: Locales)`

Fetches a single post by slug.

**Parameters:**

- `slug: string` - Post slug
- `lang?: Locales` - Language locale (default: "en")

**Usage:**

```tsx
import { getPage, getPostsByType } from "@/lib/apis"

// In a page component (SSG)
export async function generateStaticProps() {
  const page = await getPage("about")
  const posts = await getPostsByType("blog", {
    featured: 1,
    load: 3,
  })

  return {
    props: { page, posts },
  }
}
```

**Features:**

- Automatic error handling
- Internationalization support
- Query string building
- Proper TypeScript types

---

## Error Handling

Error handling system with custom error classes and Sentry integration.

### Custom Error Class

**Location:** `src/lib/error.ts`

#### `CustomError`

Custom error class with additional properties for better error tracking.

**Properties:**

- `message: string` - Error message
- `ssr: boolean` - Whether error occurred during SSR
- `code: number` - HTTP status code
- `sentry: object | null` - Sentry context data

**Constructor Parameters:**

- `message: string` - Required error message
- `ssr?: boolean` - SSR context (default: false)
- `code?: number` - Error code (default: 0)
- `sentry?: object` - Sentry tracking data

#### `handlingError(error: any, sentry?: ISentry)`

Universal error handler that processes both custom and native errors.

**Parameters:**

- `error: any` - Error object to handle
- `sentry?: ISentry` - Additional Sentry context

**Usage:**

```tsx
import { CustomError, handlingError } from "@/lib/error"

try {
  throw new CustomError({
    message: "User not found",
    code: 404,
    sentry: {
      location: "src/pages/user/[id].tsx",
      component: "UserProfile",
      functionName: "fetchUser",
      line: "25",
    },
  })
} catch (error) {
  handlingError(error, {
    location: "src/pages/user/[id].tsx",
    component: "UserProfile",
    function: "getStaticProps",
  })
}
```

### Sentry Integration

**Location:** `src/lib/sentry.ts`

#### `initSentry()`

Initializes Sentry for error tracking (idempotent).

#### `SentryError(error: any, context?: object)`

Reports errors to Sentry with additional context.

**Parameters:**

- `error: any` - Error to report
- `context?: object` - Additional context data

**Usage:**

```tsx
import { SentryError } from "@/lib/sentry"

try {
  // Some operation
} catch (error) {
  SentryError(error, {
    userId: "123",
    action: "form_submission",
    formData: { email: "user@example.com" },
  })
}
```

**Features:**

- Automatic environment detection
- Context enrichment
- Production-ready configuration
- Integration with CustomError class

---

## Types

TypeScript type definitions for the application.

### General Types

**Location:** `src/lib/types/general.ts`

#### Core Types

**`Loader`**

```typescript
type Loader = "initial" | "animate" | "exit" | "end"
```

Used for animation states.

**`MegamenuVariant`**

```typescript
type MegamenuVariant = "default" | "full" | string
```

Megamenu display variants.

#### SEO Types

**`YoastSeoProp`**
Complete Yoast SEO data structure with all meta fields:

- OpenGraph properties
- Twitter Card data
- Breadcrumbs
- Reading time
- Focus keywords

#### Content Types

**`ButtonResponse`**

```typescript
type ButtonResponse = {
  label: string | null
  link: string | null
}
```

**`ImageResponse`**

```typescript
type ImageResponse = {
  fileId: string
  name: string
  url: string | StaticImageData
  alt: string
  caption: string
  description: string
}
```

**`AdditionalTypeSection`**

```typescript
type AdditionalTypeSection = {
  status?: boolean
}
```

### HTTP Handler Types

**Location:** `src/lib/types/http-handler.ts`

#### API Response Types

**`HttpHandlerResult<T>`**

```typescript
type HttpHandlerResult<T> = {
  success: true
  statusCode: 200
  message: string
  data: T
  meta: Meta
}
```

**`Meta`**

```typescript
type Meta = {
  memoryusage: string
  elapstime: number
  timestamp: number
}
```

**`MetaSeo`**

```typescript
type MetaSeo = {
  meta_table_of_content: string
  meta_robots: string
  meta_title: string
  meta_description: string
  meta_keywords: string
}
```

**`DataPage`**
Complete page data structure:

- Content and metadata
- Author information
- Categories and tags
- Custom fields for sections
- Publication status

**Usage:**

```tsx
import { DataPage, YoastSeoProp, ImageResponse } from "@/lib/types"

interface PageProps {
  page: DataPage
  seo: YoastSeoProp
  images: ImageResponse[]
}
```

---

## Queries

**Location:** `src/lib/queries.ts`

This file is currently empty and serves as a placeholder for future query utilities such as:

- Database queries
- Search functionality
- Data transformation utilities
- Caching strategies

---

## Installation & Dependencies

### Required Dependencies

```bash
# Core utilities
npm install clsx tailwind-merge

# Animation
npm install gsap

# Error tracking
npm install @sentry/nextjs

# Analytics
npm install @next/third-parties

# Node.js built-ins (for server-side)
# crypto (built-in)
```

### Environment Variables

Create a `.env.local` file with:

```bash
# Required
SITE_URL=https://yourdomain.com
API_URL=https://api.yourdomain.com

# Optional
ENVIRONMENT=production
AB_TESTING_ENABLED=true
```

### Setup Notes

1. **Sentry Configuration**: Update the DSN in `sentry.ts` with your Sentry project DSN.

2. **Metadata Setup**: Update the title and description variables in `metadata.ts`.

3. **API Configuration**: Ensure your API follows the expected response format defined in the HTTP handler types.

4. **A/B Testing**: Configure the number of variants in the `assignGroup` function based on your testing needs.

This library provides a comprehensive foundation for Next.js applications with built-in SEO, analytics, error handling, and A/B testing capabilities.
