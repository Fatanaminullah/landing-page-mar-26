# SEO Quick Fix Commands

Quick commands for common SEO issues and fixes.

## Usage

```
@seo-quick-fix --missing-title --page src/app/[locale]/page.tsx
@seo-quick-fix --missing-alt --page src/app/[locale]/page.tsx
@seo-quick-fix --external-links --page src/app/[locale]/page.tsx
@seo-quick-fix --heading-hierarchy --page src/app/[locale]/page.tsx
```

## Quick Fix Commands

### Missing Title

```
@seo-quick-fix --missing-title --page src/app/[locale]/page.tsx
```

**Fixes**: Adds missing page title using content or generates descriptive title

### Missing Alt Text

```
@seo-quick-fix --missing-alt --page src/app/[locale]/page.tsx
```

**Fixes**: Adds descriptive alt text to all images missing alt attributes

### External Links Security

```
@seo-quick-fix --external-links --page src/app/[locale]/page.tsx
```

**Fixes**: Adds `rel="noopener noreferrer"` to external links with `target="_blank"`

### Heading Hierarchy

```
@seo-quick-fix --heading-hierarchy --page src/app/[locale]/page.tsx
```

**Fixes**: Ensures single H1 and proper H2-H6 progression

### Missing Description

```
@seo-quick-fix --missing-description --page src/app/[locale]/page.tsx
```

**Fixes**: Generates meta description from page content

### Open Graph Tags

```
@seo-quick-fix --open-graph --page src/app/[locale]/page.tsx
```

**Fixes**: Adds missing Open Graph metadata for social sharing

### Twitter Card

```
@seo-quick-fix --twitter-card --page src/app/[locale]/page.tsx
```

**Fixes**: Adds Twitter Card metadata

### Canonical URL

```
@seo-quick-fix --canonical --page src/app/[locale]/page.tsx
```

**Fixes**: Adds canonical URL to prevent duplicate content

## Common Patterns

### Fix All Common Issues

```
@seo-quick-fix --all --page src/app/[locale]/page.tsx
```

### Fix Multiple Pages

```
@seo-quick-fix --missing-alt --all-pages
```

### Preview Changes Only

```
@seo-quick-fix --missing-title --page src/app/[locale]/page.tsx --preview
```

## Expected Output

### Quick Fix Report

```
🔧 Quick Fix Applied: Missing Alt Text
📄 File: src/app/[locale]/page.tsx
✅ Fixed: 3 images now have alt text
📝 Changes:
- Added alt="Danantara headquarters" to hero image
- Added alt="Team meeting" to team photo
- Added alt="Office building" to office image
```

### Preview Mode

```
👀 Preview Mode: Missing Title
📄 File: src/app/[locale]/page.tsx
📝 Proposed Changes:
+ export const metadata: Metadata = {
+   title: "Home | Danantara",
+   description: "Leading investment company...",
+ }
```

## Integration

These quick fixes integrate with the main SEO analysis system and follow the same standards and patterns.
