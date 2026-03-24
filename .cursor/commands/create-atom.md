# Create New Atomic Component

Create a new atomic component following AntiPlayground patterns with complete file structure and integrations.

## Usage

```
@create-atom --name ProductCard --type thumbnails --number 12 --features api,analytics,seo
```

## Parameters

- `--name`: Component name in PascalCase (required)
- `--type`: Atom type (`banners`, `blog`, `contact`, `general`, `thumbnails`, etc.) (required)
- `--number`: Component number for directory structure (required)
- `--features`: Comma-separated features (`api`, `analytics`, `seo`, `animation`) (optional)
- `--template`: Base template (`basic`, `form`, `card`, `hero`) (default: `basic`)

## Process

1. **Create Directory Structure**: Set up atomic component directory
2. **Generate Base Component**: Create TypeScript component with proper props
3. **Add Storybook Story**: Generate comprehensive Storybook stories
4. **Create Data File**: Add realistic data configurations
5. **Integrate Features**: Add selected features (API, analytics, SEO)
6. **Update Section Mapping**: Register component in type system

## Generated Structure

```
src/sections/atoms/{type}/{number}/
├── {ComponentName}.tsx           # Main component
├── {ComponentName}.stories.tsx   # Storybook stories
├── data.ts                      # Component data/props
├── api.ts                       # API integration (if --features api)
├── hooks.ts                     # Custom hooks (if --features api/analytics)
└── README.md                    # Component documentation
```

## Base Component Templates

### Basic Template

```tsx
import React from "react"
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { cn } from "@/lib/utils"

export type {ComponentName}Props = {
  data?: {
    title?: string | null
    subtitle?: string | null
    content?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

/**
 * {ComponentName} Component
 *
 * Features:
 * - Responsive design
 * - Tailwind CSS styling
 * - GSAP animations
 * - TypeScript support
 */
export function {ComponentName}({
  data = {},
  className,
  ...props
}: {ComponentName}Props) {
  const {
    title = "Default Title",
    subtitle = "Default subtitle",
    content = "Default content",
  } = data

  return (
    <Anim>
      <section className={cn("py-12 md:py-20", className)} {...props}>
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-muted-foreground mb-6">
                {subtitle}
              </p>
            )}
            {content && (
              <div className="max-w-2xl mx-auto">
                <p className="text-foreground">{content}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Anim>
  )
}
```

### Card Template

```tsx
import React from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Anim from "@/components/global/Anim"
import { cn } from "@/lib/utils"
import { bgDefault } from "@/assets"

export type {ComponentName}Props = {
  data?: {
    title?: string | null
    description?: string | null
    image?: string | null
    ctaText?: string | null
    ctaHref?: string | null
    items?: Array<{
      title: string
      description: string
      image?: string
      href?: string
    }> | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

/**
 * {ComponentName} Component
 *
 * Card-based layout with image and content
 */
export function {ComponentName}({
  data = {},
  className,
  ...props
}: {ComponentName}Props) {
  const {
    title = "Card Title",
    description = "Card description",
    image = bgDefault,
    ctaText = "Learn More",
    ctaHref = "#",
    items = [],
  } = data

  return (
    <Anim>
      <section className={cn("py-12 md:py-20", className)} {...props}>
        <div className="container mx-auto px-4">
          {/* Header */}
          {title && (
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {title}
              </h2>
              {description && (
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {description}
                </p>
              )}
            </div>
          )}

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items?.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                {item.image && (
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                {item.href && (
                  <CardContent>
                    <Button variant="outline" asChild>
                      <a href={item.href}>Learn More</a>
                    </Button>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* CTA */}
          {ctaText && ctaHref && (
            <div className="text-center mt-12">
              <Button size="lg" asChild>
                <a href={ctaHref}>{ctaText}</a>
              </Button>
            </div>
          )}
        </div>
      </section>
    </Anim>
  )
}
```

### Form Template

```tsx
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Anim from "@/components/global/Anim"
import { cn } from "@/lib/utils"

export type {ComponentName}Props = {
  data?: {
    title?: string | null
    description?: string | null
    fields?: Array<{
      name: string
      label: string
      type: "text" | "email" | "textarea"
      required?: boolean
      placeholder?: string
    }> | null
    submitText?: string | null
  } & AdditionalTypeSection
} & React.HTMLAttributes<HTMLDivElement>

/**
 * {ComponentName} Component
 *
 * Form-based component with validation and submission
 */
export function {ComponentName}({
  data = {},
  className,
  ...props
}: {ComponentName}Props) {
  const {
    title = "Form Title",
    description = "Fill out the form below",
    fields = [
      { name: "name", label: "Name", type: "text", required: true, placeholder: "Your name" },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "your@email.com" },
      { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Your message" },
    ],
    submitText = "Submit",
  } = data

  const [formData, setFormData] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))

    console.log("Form submitted:", formData)
    setIsSubmitting(false)
    setFormData({})
  }

  const renderField = (field: typeof fields[0]) => {
    const value = formData[field.name] || ""

    switch (field.type) {
      case "textarea":
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Textarea
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              value={value}
              onChange={(e) => handleInputChange(field.name, e.target.value)}
              required={field.required}
            />
          </div>
        )

      default:
        return (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Input
              type={field.type}
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              value={value}
              onChange={(e) => handleInputChange(field.name, e.target.value)}
              required={field.required}
            />
          </div>
        )
    }
  }

  return (
    <Anim>
      <section className={cn("py-12 md:py-20", className)} {...props}>
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && (
                  <CardDescription>{description}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {fields?.map(renderField)}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? "Submitting..." : submitText}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Anim>
  )
}
```

## Feature Integration

### API Integration (--features api)

Automatically adds:

- API client methods
- Custom React hooks
- Type-safe API calls
- Error handling
- Loading states

### Analytics Integration (--features analytics)

Automatically adds:

- Event tracking hooks
- Viewport tracking
- Interaction tracking
- Custom analytics events

### SEO Integration (--features seo)

Automatically adds:

- Meta tag generation
- Structured data
- Semantic HTML
- Image optimization
- Performance enhancements

### Animation Integration (--features animation)

Automatically adds:

- Advanced GSAP animations
- Scroll-triggered animations
- Hover effects
- Transition animations

## Section Mapping Update

Automatically updates `src/sections/map-sections.ts`:

```typescript
// Add to SectionsName union type
export type SectionsName =
  | "existing-sections"
  | "{type}-{number}" // e.g., "thumbnails-12"

// Add to SectionsMappingProps
export type SectionsMappingProps = {
  // ... existing mappings
  "{type}-{number}": {ComponentName}Props
}
```

## Storybook Story Template

```tsx
import type { Meta, StoryObj } from "@storybook/react"
import { {ComponentName} } from "./{ComponentName}"

const meta: Meta<typeof {ComponentName}> = {
  title: "Sections/Atoms/{Type}/{ComponentName}",
  component: {ComponentName},
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    data: {
      control: "object",
      description: "Component data props",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data: {
      title: "{ComponentName} Title",
      subtitle: "This is a subtitle for the {ComponentName} component",
      // Add template-specific props
    },
  },
}

export const WithCustomContent: Story = {
  args: {
    data: {
      title: "Custom Content",
      subtitle: "Customized version with different content",
      // Template-specific customizations
    },
  },
}

export const Minimal: Story = {
  args: {
    data: {
      title: "Minimal Version",
      // Minimal configuration
    },
  },
}
```

## Data File Template

```tsx
import { {ComponentName}Props } from "./{ComponentName}"

export const {componentName}Data: {ComponentName}Props["data"][] = [
  {
    title: "Default {ComponentName}",
    subtitle: "This is the default configuration",
    // Template-specific data
  },
  {
    title: "Alternative {ComponentName}",
    subtitle: "Alternative configuration with different content",
    // Template-specific data
  },
  {
    title: "Featured {ComponentName}",
    subtitle: "Featured version with enhanced content",
    // Template-specific data
  },
]

export const default{ComponentName}Data = {componentName}Data[0]
```

## Quality Assurance

### Component Structure

- ✅ **TypeScript Props**: Proper interface with `AdditionalTypeSection`
- ✅ **HTML Attributes**: Extends `React.HTMLAttributes<HTMLDivElement>`
- ✅ **Default Props**: Sensible default values
- ✅ **Anim Wrapper**: Component wrapped for animations
- ✅ **Class Merging**: Uses `cn()` utility

### File Organization

- ✅ **Atomic Structure**: Follows atoms/{type}/{number} pattern
- ✅ **Complete Files**: All required files generated
- ✅ **Import Paths**: Correct import aliases used
- ✅ **Export Pattern**: Proper named exports

### Integration

- ✅ **Section Mapping**: Updated type definitions
- ✅ **Storybook**: Complete story variants
- ✅ **Feature Integration**: Selected features properly integrated
- ✅ **Documentation**: README with usage examples

## Error Handling

- **Invalid component name** → Suggest valid PascalCase format
- **Duplicate component** → Warn about existing component and offer alternatives
- **Invalid type** → Show available atom types
- **Missing number** → Auto-generate next available number
- **Feature conflicts** → Warn about incompatible feature combinations
