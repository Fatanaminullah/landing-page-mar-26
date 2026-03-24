# SEO Analysis and Fix Command

Analyze SEO elements on pages and automatically fix missing or incorrect SEO metadata and content elements.

## Usage

```
@seo-analyze --page src/app/[locale]/page.tsx --fix
@seo-analyze --all --fix
@seo-analyze --check-only
```

## Parameters

- `--page`: Specific page file to analyze (e.g., `src/app/[locale]/about/page.tsx`)
- `--all`: Analyze all pages in the app directory
- `--fix`: Automatically fix detected issues (default: check-only mode)
- `--check-only`: Only report issues without fixing (default behavior)

## SEO Elements Analyzed

### Head Elements (Metadata)

- **Title**: Unique, descriptive, 50-60 characters
- **Description**: Compelling summary, 150-160 characters
- **Canonical URL**: Prevent duplicate content
- **Open Graph**: Social media sharing optimization
- **Twitter Card**: Twitter sharing optimization
- **Robots**: Search engine indexing rules
- **Viewport**: Mobile responsiveness
- **Favicon**: Site icons

### Body Elements (Content)

- **Heading Structure**: Proper H1-H6 hierarchy
- **Image Alt Text**: Accessibility and SEO
- **Link Attributes**: External link security
- **Semantic HTML**: Proper element usage
- **Content Structure**: Logical flow and readability

## Analysis Process

1. **Scan Page Files**: Identify all page components in `src/app/[locale]/`
2. **Extract Metadata**: Parse `metadata` exports and `generateMetadata` functions
3. **Analyze Content**: Check JSX/TSX content for SEO elements
4. **Validate Standards**: Compare against SEO best practices
5. **Generate Report**: List all issues with severity levels
6. **Apply Fixes**: Automatically correct issues when `--fix` is used

## SEO Standards Checked

### Metadata Requirements

```tsx
// ✅ Required metadata structure
export const metadata: Metadata = {
  title: "Page Title | Site Name",
  description: "Compelling description under 160 characters",
  openGraph: {
    title: "Social Media Title",
    description: "Social media description",
    images: [{ url: "/img/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Twitter Title",
    description: "Twitter description",
    images: ["/img/twitter-image.jpg"],
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://site.com/page",
  },
}
```

### Content Requirements

```tsx
// ✅ Proper heading structure
<h1>Main Page Title</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>

// ✅ Image with alt text
<Image src="/img/example.jpg" alt="Descriptive alt text" width={300} height={200} />

// ✅ External links with security
<a href="https://external.com" target="_blank" rel="noopener noreferrer">
  External Link
</a>
```

## Issue Categories

### Critical Issues (Auto-fix)

- Missing page title
- Missing meta description
- Missing Open Graph tags
- Missing Twitter Card
- Images without alt text
- External links without security attributes

### Warning Issues (Suggestions)

- Title too long/short
- Description too long/short
- Multiple H1 tags
- Poor heading hierarchy
- Missing canonical URL

### Info Issues (Best Practices)

- Missing structured data
- No social media optimization
- Missing favicon
- Poor content structure

## Auto-Fix Capabilities

### Metadata Fixes

- Generate missing titles from page content
- Create descriptions from page text
- Add Open Graph and Twitter Card metadata
- Set proper canonical URLs
- Configure robots meta tags

### Content Fixes

- Add alt text to images
- Fix external link security
- Correct heading hierarchy
- Add missing semantic elements
- Optimize content structure

## Expected Output

### Analysis Report

```
SEO Analysis Report for src/app/[locale]/page.tsx

✅ PASSED (8/10 checks)
- Title: "Home | Danantara" ✓
- Description: "Leading investment company..." ✓
- Open Graph: Complete ✓
- Twitter Card: Complete ✓
- Images: All have alt text ✓
- Links: Secure external links ✓

⚠️ WARNINGS (2 issues)
- Missing canonical URL
- Multiple H1 tags detected

🔧 AUTO-FIXED (1 issue)
- Added missing alt text to hero image
```

### Fixed Code Example

```tsx
// Before
export default function HomePage() {
  return (
    <div>
      <h1>Welcome</h1>
      <h1>About Us</h1> {/* Duplicate H1 */}
      <Image src="/hero.jpg" width={1200} height={600} /> {/* No alt */}
      <a href="https://external.com" target="_blank">
        External
      </a>{" "}
      {/* No rel */}
    </div>
  )
}

// After
export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Danantara</h1>
      <h2>About Us</h2> {/* Fixed hierarchy */}
      <Image
        src="/hero.jpg"
        alt="Danantara headquarters building"
        width={1200}
        height={600}
      />
      <a href="https://external.com" target="_blank" rel="noopener noreferrer">
        External
      </a>
    </div>
  )
}
```

## Integration with Existing Tools

- **Base Metadata**: Uses `src/lib/metadata.ts` as foundation
- **SEO Utils**: Leverages `src/lib/utils.ts` helper functions
- **Type Safety**: Follows Next.js Metadata API patterns
- **Existing Scripts**: Complements `scripts/seo-check.js`

## Quality Assurance

- ✅ **Type Safety**: All fixes follow TypeScript patterns
- ✅ **Next.js Standards**: Uses App Router metadata API
- ✅ **Accessibility**: Ensures WCAG compliance
- ✅ **Performance**: Optimizes for Core Web Vitals
- ✅ **Best Practices**: Follows modern SEO standards

## Error Handling

- Invalid page path → Show available pages
- Parse errors → Skip file with warning
- Missing dependencies → Install required packages
- Permission issues → Request file access
- Backup creation → Create backup before modifications
