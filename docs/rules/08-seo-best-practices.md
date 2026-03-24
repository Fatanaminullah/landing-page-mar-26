# SEO Best Practices and Optimization

## Meta Tags and Metadata

### Next.js Metadata API

Use Next.js 14 App Router metadata API for all SEO configurations:

```tsx
// src/app/page.tsx or any page
import type { Metadata } from "next"
import { generateMetadataSeo } from "@/lib/utils"

export const metadata: Metadata = generateMetadataSeo({
  title: "Page Title",
  description: "Page description under 160 characters",
  keywords: ["keyword1", "keyword2", "keyword3"],
  openGraph: {
    title: "Social Media Title",
    description: "Social media description",
    images: [
      {
        url: "/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Open Graph image description",
      },
    ],
  },
})
```

### Required Meta Tags

Every page MUST include these essential meta tags through metadata:

- **Title**: Unique, descriptive, 50-60 characters
- **Description**: Compelling summary, 150-160 characters
- **Canonical URL**: Prevent duplicate content issues
- **Open Graph tags**: For social media sharing
- **Twitter Card**: For Twitter sharing
- **Viewport**: For mobile responsiveness

### Dynamic Metadata

For dynamic pages, use `generateMetadata` function:

```tsx
// src/app/blog/[slug]/page.tsx
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = await getPost(params.slug)

  return generateMetadataSeo({
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage],
      type: "article",
      publishedTime: post.publishedDate,
      modifiedTime: post.modifiedDate,
      authors: [post.author.name],
    },
  })
}
```

## Content Optimization

### Heading Structure

Maintain proper heading hierarchy for SEO and accessibility:

```tsx
// ✅ Proper heading structure
export function BlogPost() {
  return (
    <article>
      <header>
        <h1>Main Article Title</h1>
        <p>Article introduction</p>
      </header>

      <section>
        <h2>First Main Section</h2>
        <h3>Subsection</h3>
        <p>Content...</p>

        <h3>Another Subsection</h3>
        <p>Content...</p>
      </section>

      <section>
        <h2>Second Main Section</h2>
        <p>Content...</p>
      </section>
    </article>
  )
}
```

### Semantic HTML

Use semantic HTML elements for better SEO:

```tsx
// ✅ Semantic structure
<main>
  <article>
    <header>
      <h1>Article Title</h1>
      <time dateTime="2024-08-19">August 19, 2024</time>
    </header>

    <section>
      <h2>Section Title</h2>
      <p>Content...</p>
    </section>

    <aside>
      <h3>Related Articles</h3>
      <nav>
        <ul>
          <li>
            <a href="/related-1">Related Article 1</a>
          </li>
        </ul>
      </nav>
    </aside>
  </article>
</main>
```

### Content Guidelines

1. **Keyword Optimization**: Use primary keywords naturally in content
2. **Content Length**: Aim for 300+ words for substantial pages
3. **Internal Linking**: Link to related pages with descriptive anchor text
4. **External Links**: Use `rel="noopener noreferrer"` for external links
5. **Content Freshness**: Regular updates for better rankings

## Image SEO

### Alt Text Best Practices

```tsx
import Image from "next/image"
import { imgProductShowcase } from "@/assets"

// ✅ Descriptive alt text
<Image
  src={imgProductShowcase}
  alt="MacBook Pro displaying the AntiPlayground dashboard interface"
  width={800}
  height={600}
  priority // For above-the-fold images
/>

// ✅ Decorative images
<Image
  src={bgPattern}
  alt=""
  fill
  className="object-cover -z-10"
/>
```

### Image Optimization

1. **Next.js Image Component**: Always use for automatic optimization
2. **File Formats**: WebP for modern browsers, fallback to JPEG/PNG
3. **Sizing**: Provide appropriate width and height
4. **Loading**: Use `priority` for above-the-fold, `loading="lazy"` for others
5. **Compression**: Optimize images before adding to project

## Schema Markup and Structured Data

### JSON-LD Implementation

Add structured data for rich snippets:

```tsx
// src/app/blog/[slug]/page.tsx
export default function BlogPost({ post }: { post: Post }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "AntiPlayground",
      logo: {
        "@type": "ImageObject",
        url: "https://antiplayground.com/logo.png",
      },
    },
    datePublished: post.publishedDate,
    dateModified: post.modifiedDate,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>{/* Article content */}</article>
    </>
  )
}
```

### Common Schema Types

1. **Organization**: Company information
2. **Article**: Blog posts and news
3. **Product**: E-commerce products
4. **BreadcrumbList**: Navigation breadcrumbs
5. **WebSite**: Site search functionality

## URL Structure and Navigation

### URL Best Practices

```tsx
// ✅ Good URL structure
/blog/seo-best-practices-nextjs
/products/web-development-services
/about/team

// ❌ Avoid
/blog/post?id=123
/products/item_456
/page1.html
```

### Internal Linking Strategy

```tsx
import { Link } from "@/components/anti/link"

// ✅ Descriptive anchor text
<Link href="/services/web-development">
  Learn more about our web development services
</Link>

// ✅ Related content linking
<section className="related-posts">
  <h3>Related Articles</h3>
  <nav>
    <ul>
      <li>
        <Link href="/blog/nextjs-performance-tips">
          Next.js Performance Optimization Tips
        </Link>
      </li>
    </ul>
  </nav>
</section>
```

### Breadcrumbs Implementation

```tsx
import Breadcrumbs from "@/components/anti/breadcrumbs"

export default function ProductPage() {
  const breadcrumbPaths = [
    { label: "Products", href: "/products" },
    { label: "Web Development", href: "/products/web-development" },
    { label: "Custom Solutions" }, // Current page
  ]

  return (
    <main>
      <Breadcrumbs paths={breadcrumbPaths} />
      {/* Page content */}
    </main>
  )
}
```

## Performance and Core Web Vitals

### Loading Performance

```tsx
// ✅ Optimize images for LCP
<Image
  src={heroImage}
  alt="Hero image"
  priority
  fill
  sizes="100vw"
  className="object-cover"
/>

// ✅ Preload critical resources
<link
  rel="preload"
  href="/fonts/proxima-nova-regular.woff2"
  as="font"
  type="font/woff2"
  crossOrigin="anonymous"
/>
```

### Code Splitting and Lazy Loading

```tsx
import dynamic from "next/dynamic"

// ✅ Dynamic imports for non-critical components
const HeavyComponent = dynamic(() => import("./HeavyComponent"), {
  loading: () => <div>Loading...</div>,
})

// ✅ Lazy load below-the-fold content
export function ProductGrid() {
  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <LazyProductGrid />
    </Suspense>
  )
}
```

## Local SEO (if applicable)

### Business Information

```tsx
// Local business structured data
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "AntiPlayground",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Business Street",
    addressLocality: "City",
    addressRegion: "State",
    postalCode: "12345",
    addressCountry: "US",
  },
  telephone: "+1-555-123-4567",
  url: "https://antiplayground.com",
  openingHours: "Mo-Fr 09:00-17:00",
}
```

## Analytics and Monitoring

### SEO Performance Tracking

```tsx
// Track SEO-related events
import { sendGTMEvent } from "@/lib/utils"

export function trackSEOEvent() {
  sendGTMEvent("seo_interaction", {
    event_category: "SEO",
    event_action: "search_result_click",
    page_title: document.title,
    page_url: window.location.href,
  })
}
```

### Core Web Vitals Monitoring

```tsx
// Monitor performance metrics
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals"

export function initWebVitals() {
  getCLS(console.log)
  getFID(console.log)
  getFCP(console.log)
  getLCP(console.log)
  getTTFB(console.log)
}
```

## SEO Checklist

### Pre-Launch Checklist

- [ ] All pages have unique, descriptive titles
- [ ] Meta descriptions are compelling and under 160 characters
- [ ] Images have appropriate alt text
- [ ] Heading hierarchy is logical (h1 → h2 → h3)
- [ ] Internal linking strategy implemented
- [ ] Robots.txt and sitemap.xml are configured
- [ ] Schema markup added for relevant content types
- [ ] Mobile responsiveness tested
- [ ] Page loading speed optimized
- [ ] SSL certificate installed
- [ ] Google Search Console and Analytics set up

### Content Optimization Checklist

- [ ] Primary keywords identified and naturally incorporated
- [ ] Content provides value and answers user questions
- [ ] Related internal links included
- [ ] External links use appropriate rel attributes
- [ ] Content is regularly updated and fresh
- [ ] Duplicate content issues resolved
- [ ] URL structure is clean and descriptive

## Common SEO Mistakes to Avoid

### Technical Issues

```tsx
// ❌ Avoid duplicate titles
export const metadata = {
  title: "Home | AntiPlayground | Home", // Repetitive
}

// ✅ Unique, descriptive titles
export const metadata = {
  title: "Web Development Services | AntiPlayground",
}

// ❌ Missing alt text
<Image src={product} width={300} height={200} />

// ✅ Descriptive alt text
<Image
  src={product}
  alt="Modern laptop displaying our web application dashboard"
  width={300}
  height={200}
/>
```

### Content Issues

```tsx
// ❌ Keyword stuffing
<p>
  Web development services web development company best web development
  expert web development team web development solutions...
</p>

// ✅ Natural keyword integration
<p>
  Our experienced web development team creates custom solutions that
  drive business growth and deliver exceptional user experiences.
</p>
```

This SEO best practices guide ensures your Next.js application follows modern SEO standards and provides excellent search engine visibility while maintaining great user experience.
