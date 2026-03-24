#!/usr/bin/env node

/**
 * AntiPlayground Quality Score System
 *
 * This script checks best practices and generates a quality score report.
 * Each rule has points - the total score represents project quality.
 *
 * Usage:
 *   node scripts/quality-score.js
 *   bun scripts/quality-score.js
 *
 * Output: QUALITY_SCORE.md
 */

import fs from "fs"
import path from "path"
import { execSync } from "child_process"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, "..")
const SRC_DIR = path.join(ROOT_DIR, "src")
const APP_DIR = path.join(SRC_DIR, "app")
const PUBLIC_IMG_DIR = path.join(ROOT_DIR, "public", "img")

// ============================================================================
// CONFIGURATION
// ============================================================================

const CONFIG = {
  outputFile: path.join(ROOT_DIR, "QUALITY_SCORE.md"),
  jsonOutputFile: path.join(ROOT_DIR, "quality-score.json"),
  passingScore: 70, // Minimum percentage to pass
  categories: {
    seo: { name: "SEO & Metadata", weight: 1 },
    accessibility: { name: "Accessibility", weight: 1 },
    structure: { name: "Code Structure", weight: 1 },
    styling: { name: "Styling & Design Tokens", weight: 1 },
    performance: { name: "Performance", weight: 1 },
  },
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Recursively get all files matching extensions
 */
function getFiles(dir, extensions = [".tsx", ".ts"], files = []) {
  if (!fs.existsSync(dir)) return files

  const items = fs.readdirSync(dir, { withFileTypes: true })

  for (const item of items) {
    const fullPath = path.join(dir, item.name)

    if (item.isDirectory()) {
      // Skip node_modules, .next, etc.
      if (
        !["node_modules", ".next", ".git", "storybook-static"].includes(
          item.name
        )
      ) {
        getFiles(fullPath, extensions, files)
      }
    } else if (extensions.some((ext) => item.name.endsWith(ext))) {
      files.push(fullPath)
    }
  }

  return files
}

/**
 * Recursively get all page.tsx files under app directory (route pages)
 */
function getAppPages(dir = APP_DIR, pages = []) {
  if (!fs.existsSync(dir)) return pages

  const items = fs.readdirSync(dir, { withFileTypes: true })

  for (const item of items) {
    const fullPath = path.join(dir, item.name)

    if (item.isDirectory()) {
      if (
        !["node_modules", ".next", ".git", "storybook-static"].includes(
          item.name
        )
      ) {
        getAppPages(fullPath, pages)
      }
    } else if (item.name === "page.tsx") {
      pages.push(fullPath)
    }
  }

  return pages
}
/**
 * Find specifically named files within the app directory (recursive)
 * Helpful for finding error.tsx, loading.tsx, etc. that might be nested.
 */
function findFileInApp(fileName) {
  // Check root first (fastest)
  const rootPath = path.join(APP_DIR, fileName)
  if (fileExists(rootPath)) return rootPath

  // Scan recursively
  const allFiles = getFiles(APP_DIR, [".tsx"])
  return allFiles.find((f) => path.basename(f) === fileName)
}

/**
 * Read file content safely
 */
function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, "utf-8")
  } catch {
    return null
  }
}

/**
 * Check if file exists
 */
function fileExists(filePath) {
  return fs.existsSync(filePath)
}

/**
 * Get relative path from root
 */
function relativePath(filePath) {
  return path.relative(ROOT_DIR, filePath)
}

/**
 * Recursively get all image files from a directory
 */
function getImageFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files

  const items = fs.readdirSync(dir, { withFileTypes: true })

  for (const item of items) {
    const fullPath = path.join(dir, item.name)

    if (item.isDirectory()) {
      getImageFiles(fullPath, files)
    } else {
      // Common image extensions
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".webp",
        ".svg",
        ".bmp",
        ".ico",
      ]
      if (
        imageExtensions.some((ext) => item.name.toLowerCase().endsWith(ext))
      ) {
        files.push(fullPath)
      }
    }
  }

  return files
}

/**
 * Run react-doctor and parse score from output
 * @returns {{ score: number, maxScore: number, percentage: number } | null}
 */
function runReactDoctor() {
  try {
    const stdout = execSync("npx -y react-doctor@latest . --verbose", {
      cwd: ROOT_DIR,
      encoding: "utf-8",
      maxBuffer: 10 * 1024 * 1024, // 10MB
    })
    // Parse "95 / 100" pattern from output
    const match = stdout.match(/(\d+)\s*\/\s*100/)
    if (match) {
      const score = Number.parseInt(match[1], 10)
      return {
        score,
        maxScore: 100,
        percentage: score,
      }
    }
  } catch (_) {
    // react-doctor may still print score before exiting
    // or fail silently - return null
  }
  return null
}

/**
 * Get file size in bytes
 */
function getFileSize(filePath) {
  try {
    const stats = fs.statSync(filePath)
    return stats.size
  } catch {
    return 0
  }
}

/**
 * Format bytes to human-readable size
 */
function formatBytes(bytes) {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
}

// ============================================================================
// RULES DEFINITION
// ============================================================================

/**
 * Each rule should return:
 * {
 *   passed: boolean,
 *   score: number (points earned),
 *   maxScore: number (max possible points),
 *   message: string (description),
 *   details: string[] (optional - list of issues/successes)
 * }
 */

const RULES = [
  // ---------------------------------------------------------------------------
  // SEO & Metadata Rules
  // ---------------------------------------------------------------------------
  {
    id: "seo-robots-ts",
    name: "robots.ts exists",
    category: "seo",
    points: 10,
    description: "The robots.ts file is mandatory for SEO configuration",
    check: () => {
      const robotsPath = path.join(APP_DIR, "robots.ts")
      const exists = fileExists(robotsPath)

      return {
        passed: exists,
        score: exists ? 10 : 0,
        maxScore: 10,
        message: exists
          ? "✅ robots.ts exists"
          : "❌ robots.ts is missing (src/app/robots.ts)",
        details: exists ? [] : ["Create src/app/robots.ts for SEO"],
      }
    },
  },
  {
    id: "seo-sitemap-ts",
    name: "sitemap.ts exists",
    category: "seo",
    points: 10,
    description: "The sitemap.ts file is mandatory for SEO",
    check: () => {
      const sitemapPath = path.join(APP_DIR, "sitemap.ts")
      const exists = fileExists(sitemapPath)

      return {
        passed: exists,
        score: exists ? 10 : 0,
        maxScore: 10,
        message: exists
          ? "✅ sitemap.ts exists"
          : "❌ sitemap.ts is missing (src/app/sitemap.ts)",
        details: exists ? [] : ["Create src/app/sitemap.ts for SEO"],
      }
    },
  },
  {
    id: "seo-page-metadata",
    name: "Every page has SEO metadata (title, description, canonical, keywords)",
    category: "seo",
    points: 15,
    description:
      "Every page route should expose metadata with title, description, canonical URL, and keywords (via export const metadata or generateMetadata)",
    check: () => {
      const pages = getAppPages()
      if (pages.length === 0) {
        return {
          passed: true,
          score: 15,
          maxScore: 15,
          message: "✅ No page routes found (N/A)",
          details: [],
        }
      }

      const issues = []
      let pagesWithFullMetadata = 0

      for (const pagePath of pages) {
        // Collect content from page + layout(s) so we detect inherited metadata
        const dir = path.dirname(pagePath)
        const contents = [readFile(pagePath) || ""]

        // Same-directory layout
        const localLayoutPath = path.join(dir, "layout.tsx")
        if (fileExists(localLayoutPath)) {
          contents.push(readFile(localLayoutPath) || "")
        }

        // Root layout (always considered for root-level pages; for nested, root still applies)
        const rootLayoutPath = path.join(APP_DIR, "layout.tsx")
        if (fileExists(rootLayoutPath) && dir !== APP_DIR) {
          contents.push(readFile(rootLayoutPath) || "")
        }

        const combined = contents.join("\n")

        const hasMetadataExport =
          /export\s+(const|async\s+function)\s+(metadata|generateMetadata)/.test(
            combined
          )
        const hasTitle =
          /\b(title|"title"|'title')\s*[:=]/.test(combined) ||
          /metadata\.title|generateMetadata/.test(combined)
        const hasDescription =
          /\b(description|"description"|'description')\s*[:=]/.test(combined) ||
          /metadata\.description/.test(combined)
        const hasCanonical =
          /\b(canonical|alternates)\s*[:.]/.test(combined) ||
          /alternates\s*[?:.]/.test(combined)
        const hasKeywords =
          /\b(keywords|"keywords"|'keywords')\s*[:=]/.test(combined) ||
          /metadata\.keywords/.test(combined)

        const missing = []
        if (!hasMetadataExport) missing.push("metadata/generateMetadata export")
        if (!hasTitle) missing.push("title")
        if (!hasDescription) missing.push("description")
        if (!hasCanonical) missing.push("canonical (or alternates)")
        if (!hasKeywords) missing.push("keywords")

        const routePath = path.relative(APP_DIR, dir) || "/"
        const routeLabel = routePath === "." ? "/" : `/${routePath}`

        if (missing.length === 0) {
          pagesWithFullMetadata++
        } else {
          issues.push(
            `${routeLabel} (page.tsx): missing ${missing.join(", ")}`
          )
        }
      }

      const total = pages.length
      const score =
        total > 0 ? Math.round((pagesWithFullMetadata / total) * 15) : 15
      const passed = issues.length === 0

      return {
        passed,
        score,
        maxScore: 15,
        message: passed
          ? `✅ All ${total} page(s) have full SEO metadata (title, description, canonical, keywords)`
          : `❌ ${issues.length}/${total} page(s) missing SEO metadata`,
        details:
          issues.length > 0
            ? [
                "Each page (or its layout) should export metadata with: title, description, alternates.canonical, keywords",
                ...issues.slice(0, 15),
              ]
            : [],
      }
    },
  },

  // ---------------------------------------------------------------------------
  // Accessibility Rules
  // ---------------------------------------------------------------------------
  {
    id: "a11y-section-id",
    name: "Section tags have id attribute",
    category: "accessibility",
    points: 15,
    description:
      "Every <section> tag should have an id attribute for navigation and accessibility",
    check: () => {
      const files = getFiles(SRC_DIR, [".tsx"])
      const issues = []
      let totalSections = 0
      let sectionsWithId = 0

      for (const file of files) {
        const content = readFile(file)
        if (!content) continue

        // Find all <section tags (including self-closing and with attributes)
        const sectionMatches = content.match(/<section[^>]*>/g) || []

        for (const match of sectionMatches) {
          totalSections++

          // Check if it has an id attribute
          // Handles: id="...", id='...', id={...}, {...props} (spread)
          const hasId =
            /\bid\s*=/.test(match) || /\{\s*\.\.\.props\s*\}/.test(match)

          if (hasId) {
            sectionsWithId++
          } else {
            // Extract approximate line number
            const lines = content.split("\n")
            let lineNum = 0
            let charCount = 0
            const matchIndex = content.indexOf(match)

            for (let i = 0; i < lines.length; i++) {
              charCount += lines[i].length + 1
              if (charCount > matchIndex) {
                lineNum = i + 1
                break
              }
            }

            issues.push(`${relativePath(file)}:${lineNum}`)
          }
        }
      }

      if (totalSections === 0) {
        return {
          passed: true,
          score: 15,
          maxScore: 15,
          message: "✅ No section tags found (N/A)",
          details: [],
        }
      }

      const percentage = (sectionsWithId / totalSections) * 100
      const score = Math.round((sectionsWithId / totalSections) * 15)
      const passed = percentage >= 80 // 80% threshold

      return {
        passed,
        score,
        maxScore: 15,
        message: passed
          ? `✅ ${sectionsWithId}/${totalSections} sections have id (${percentage.toFixed(0)}%)`
          : `❌ ${sectionsWithId}/${totalSections} sections have id (${percentage.toFixed(0)}%)`,
        details:
          issues.length > 0
            ? [`Sections missing id:`, ...issues.slice(0, 10)]
            : [],
      }
    },
  },

  // ---------------------------------------------------------------------------
  // Code Structure Rules
  // ---------------------------------------------------------------------------
  {
    id: "structure-error-page",
    name: "error.tsx exists",
    category: "structure",
    points: 5,
    description: "Error page handler should exist for better UX",
    check: () => {
      const errorPath = findFileInApp("error.tsx")
      const exists = !!errorPath

      return {
        passed: exists,
        score: exists ? 5 : 0,
        maxScore: 5,
        message: exists
          ? `✅ error.tsx exists (${relativePath(errorPath)})`
          : "❌ error.tsx is missing (src/app/error.tsx)",
        details: [],
      }
    },
  },
  {
    id: "structure-not-found-page",
    name: "not-found.tsx exists",
    category: "structure",
    points: 5,
    description: "404 page handler should exist for better UX",
    check: () => {
      const notFoundPath = findFileInApp("not-found.tsx")
      const exists = !!notFoundPath

      return {
        passed: exists,
        score: exists ? 5 : 0,
        maxScore: 5,
        message: exists
          ? `✅ not-found.tsx exists (${relativePath(notFoundPath)})`
          : "❌ not-found.tsx is missing (src/app/not-found.tsx)",
        details: [],
      }
    },
  },
  {
    id: "structure-global-error",
    name: "global-error.tsx exists",
    category: "structure",
    points: 5,
    description: "Global error handler should exist for production stability",
    check: () => {
      const globalErrorPath = findFileInApp("global-error.tsx")
      const exists = !!globalErrorPath

      return {
        passed: exists,
        score: exists ? 5 : 0,
        maxScore: 5,
        message: exists
          ? `✅ global-error.tsx exists (${relativePath(globalErrorPath)})`
          : "❌ global-error.tsx is missing (src/app/global-error.tsx)",
        details: [],
      }
    },
  },
  {
    id: "structure-layout-metadata",
    name: "Layout has metadata export",
    category: "structure",
    points: 10,
    description: "Root layout should export metadata for SEO",
    check: () => {
      const layoutPath = path.join(APP_DIR, "layout.tsx")
      const content = readFile(layoutPath)

      if (!content) {
        return {
          passed: false,
          score: 0,
          maxScore: 10,
          message: "❌ layout.tsx not found",
          details: [],
        }
      }

      const hasMetadata =
        /export\s+(const|async\s+function)\s+(metadata|generateMetadata)/.test(
          content
        )

      return {
        passed: hasMetadata,
        score: hasMetadata ? 10 : 0,
        maxScore: 10,
        message: hasMetadata
          ? "✅ Layout has metadata export"
          : "❌ Layout missing metadata export",
        details: hasMetadata
          ? []
          : [
              "Add `export const metadata` or `export async function generateMetadata`",
            ],
      }
    },
  },
  {
    id: "structure-use-anti-link",
    name: "Use @/components/anti/link instead of next/link",
    category: "structure",
    points: 10,
    description:
      "All files should use the custom Link component from @/components/anti/link instead of importing directly from next/link",
    check: () => {
      const files = getFiles(SRC_DIR, [".tsx", ".ts"])
      const issues = []
      const ALLOWED_FILE = path.join(SRC_DIR, "components", "anti", "link.tsx")

      for (const file of files) {
        // Skip the anti/link.tsx file itself - it's allowed to use next/link
        if (path.resolve(file) === path.resolve(ALLOWED_FILE)) {
          continue
        }

        const content = readFile(file)
        if (!content) continue

        // Check for direct next/link imports
        // Matches: import ... from "next/link" or from 'next/link'
        const hasNextLinkImport = /from\s+["']next\/link["']/.test(content)

        if (hasNextLinkImport) {
          issues.push(relativePath(file))
        }
      }

      const passed = issues.length === 0

      return {
        passed,
        score: passed ? 10 : 0,
        maxScore: 10,
        message: passed
          ? "✅ All files use @/components/anti/link"
          : `❌ ${issues.length} file(s) import directly from next/link`,
        details:
          issues.length > 0
            ? [
                "Use: import { Link } from '@/components/anti/link'",
                "Files with direct next/link import:",
                ...issues.slice(0, 10),
              ]
            : [],
      }
    },
  },

  // ---------------------------------------------------------------------------
  // Styling & Design Tokens Rules
  // ---------------------------------------------------------------------------
  {
    id: "styling-no-arbitrary-colors",
    name: "No arbitrary color values",
    category: "styling",
    points: 15,
    description:
      "Use design tokens (e.g. text-foreground, bg-primary) instead of arbitrary colors like text-[#333] or bg-[#fff]. Gradient from-[]/via-[]/to-[] are exceptional and allowed.",
    check: () => {
      const files = getFiles(SRC_DIR, [".tsx", ".ts"])
      const issues = []

      // Gradient from-/via-/to-[] are exceptional: arbitrary gradient stop colors are allowed
      const isGradientArbitrary = (match) =>
        /^(?:from|via|to)-\[/.test(match)

      // Regex patterns for arbitrary color values in Tailwind classes
      // Matches: text-[#...], bg-[#...], border-[#...], fill-[#...], stroke-[#...], etc.
      // Also matches rgb/rgba/hsl/hsla patterns
      const arbitraryColorPatterns = [
        // Hex colors: text-[#333], bg-[#ffffff], etc.
        /(?:text|bg|border|outline|ring|fill|stroke|accent|caret|decoration|shadow|from|via|to|divide|placeholder)-\[#[0-9a-fA-F]{3,8}\]/g,
        // RGB/RGBA colors: text-[rgb(...)], bg-[rgba(...)]
        /(?:text|bg|border|outline|ring|fill|stroke|accent|caret|decoration|shadow|from|via|to|divide|placeholder)-\[rgba?\([^)]+\)\]/g,
        // HSL/HSLA colors: text-[hsl(...)], bg-[hsla(...)]
        /(?:text|bg|border|outline|ring|fill|stroke|accent|caret|decoration|shadow|from|via|to|divide|placeholder)-\[hsla?\([^)]+\)\]/g,
      ]

      for (const file of files) {
        const content = readFile(file)
        if (!content) continue

        const lines = content.split("\n")

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i]

          for (const pattern of arbitraryColorPatterns) {
            const matches = line.match(pattern)
            if (matches) {
              for (const match of matches) {
                if (isGradientArbitrary(match)) continue // gradient from-/via-/to-[] are exceptional
                issues.push({
                  file: relativePath(file),
                  line: i + 1,
                  value: match,
                })
              }
            }
          }
        }
      }

      const passed = issues.length === 0

      return {
        passed,
        score: passed ? 15 : 0,
        maxScore: 15,
        message: passed
          ? "✅ No arbitrary color values found"
          : `❌ ${issues.length} arbitrary color value(s) found`,
        details:
          issues.length > 0
            ? [
                "Use design tokens instead of arbitrary colors:",
                "  ❌ text-[#333] → ✅ text-foreground or text-gray-700",
                "  ❌ bg-[#fff] → ✅ bg-background or bg-white",
                "",
                "Files with arbitrary colors:",
                ...issues
                  .slice(0, 15)
                  .map((i) => `  ${i.file}:${i.line} → ${i.value}`),
                ...(issues.length > 15
                  ? [`  ... and ${issues.length - 15} more`]
                  : []),
              ]
            : [],
      }
    },
  },
  {
    id: "styling-no-arbitrary-font-size",
    name: "No arbitrary font size values",
    category: "styling",
    points: 15,
    description:
      "Use design tokens (e.g. text-sm, text-lg) instead of arbitrary font sizes like text-[12px] or text-[1rem]",
    check: () => {
      const files = getFiles(SRC_DIR, [".tsx", ".ts"])
      const issues = []

      // Regex pattern for arbitrary font size values
      // Matches: text-[12px], text-[1rem], text-[0.875rem], text-[14pt], etc.
      // Excludes color values (already handled by another rule)
      const arbitraryFontSizePattern =
        /text-\[[\d.]+(?:px|rem|em|pt|vh|vw|%)\]/g

      for (const file of files) {
        const content = readFile(file)
        if (!content) continue

        const lines = content.split("\n")

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i]
          const matches = line.match(arbitraryFontSizePattern)

          if (matches) {
            for (const match of matches) {
              issues.push({
                file: relativePath(file),
                line: i + 1,
                value: match,
              })
            }
          }
        }
      }

      const passed = issues.length === 0

      return {
        passed,
        score: passed ? 15 : 0,
        maxScore: 15,
        message: passed
          ? "✅ No arbitrary font size values found"
          : `❌ ${issues.length} arbitrary font size value(s) found`,
        details:
          issues.length > 0
            ? [
                "Use theme font sizes instead of arbitrary values:",
                "  ❌ text-[12px] → ✅ text-xs",
                "  ❌ text-[14px] → ✅ text-sm",
                "  ❌ text-[16px] → ✅ text-base",
                "  ❌ text-[1.5rem] → ✅ text-2xl",
                "",
                "Available: text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, ... text-9xl",
                "",
                "Files with arbitrary font sizes:",
                ...issues
                  .slice(0, 15)
                  .map((i) => `  ${i.file}:${i.line} → ${i.value}`),
                ...(issues.length > 15
                  ? [`  ... and ${issues.length - 15} more`]
                  : []),
              ]
            : [],
      }
    },
  },
  {
    id: "styling-no-arbitrary-font-weight",
    name: "No arbitrary font weight values",
    category: "styling",
    points: 15,
    description:
      "Use design tokens (e.g. font-medium, font-bold) instead of arbitrary font weights like font-[500] or font-[700]",
    check: () => {
      const files = getFiles(SRC_DIR, [".tsx", ".ts"])
      const issues = []

      // Regex pattern for arbitrary font weight values
      // Matches: font-[500], font-[700], font-[400], etc.
      const arbitraryFontWeightPattern = /font-\[\d{3}\]/g

      for (const file of files) {
        const content = readFile(file)
        if (!content) continue

        const lines = content.split("\n")

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i]
          const matches = line.match(arbitraryFontWeightPattern)

          if (matches) {
            for (const match of matches) {
              issues.push({
                file: relativePath(file),
                line: i + 1,
                value: match,
              })
            }
          }
        }
      }

      const passed = issues.length === 0

      return {
        passed,
        score: passed ? 15 : 0,
        maxScore: 15,
        message: passed
          ? "✅ No arbitrary font weight values found"
          : `❌ ${issues.length} arbitrary font weight value(s) found`,
        details:
          issues.length > 0
            ? [
                "Use theme font weights instead of arbitrary values:",
                "  ❌ font-[100] → ✅ font-thin",
                "  ❌ font-[300] → ✅ font-light",
                "  ❌ font-[400] → ✅ font-normal",
                "  ❌ font-[500] → ✅ font-medium",
                "  ❌ font-[600] → ✅ font-semibold",
                "  ❌ font-[700] → ✅ font-bold",
                "  ❌ font-[800] → ✅ font-extrabold",
                "  ❌ font-[900] → ✅ font-black",
                "",
                "Files with arbitrary font weights:",
                ...issues
                  .slice(0, 15)
                  .map((i) => `  ${i.file}:${i.line} → ${i.value}`),
                ...(issues.length > 15
                  ? [`  ... and ${issues.length - 15} more`]
                  : []),
              ]
            : [],
      }
    },
  },

  // ---------------------------------------------------------------------------
  // Performance Rules
  // ---------------------------------------------------------------------------
  {
    id: "perf-no-barrel-imports",
    name: "Avoid barrel imports in components",
    category: "performance",
    points: 10,
    description:
      "Direct imports are preferred over barrel imports for better tree-shaking",
    check: () => {
      const files = getFiles(SRC_DIR, [".tsx"])
      const issues = []
      let checkedFiles = 0

      // Common barrel import patterns to avoid
      const barrelPatterns = [
        /from\s+["']@\/components["']/,
        /from\s+["']@\/sections["']/,
        /from\s+["']@\/hooks["']/,
      ]

      for (const file of files) {
        const content = readFile(file)
        if (!content) continue

        checkedFiles++

        for (const pattern of barrelPatterns) {
          if (pattern.test(content)) {
            issues.push(relativePath(file))
            break
          }
        }
      }

      const percentage =
        checkedFiles > 0
          ? ((checkedFiles - issues.length) / checkedFiles) * 100
          : 100
      const score = Math.round((percentage / 100) * 10)
      const passed = issues.length === 0

      return {
        passed,
        score,
        maxScore: 10,
        message: passed
          ? "✅ No barrel imports detected"
          : `⚠️ ${issues.length} files use barrel imports`,
        details:
          issues.length > 0
            ? [`Files with barrel imports:`, ...issues.slice(0, 5)]
            : [],
      }
    },
  },
  {
    id: "perf-image-size",
    name: "Images in public/img should be under 1MB",
    category: "performance",
    points: 15,
    description:
      "All images in public/img should be optimized and under 1MB to prevent large file sizes from Figma exports",
    check: () => {
      const imageFiles = getImageFiles(PUBLIC_IMG_DIR)
      const maxSizeBytes = 1024 * 1024 // 1MB
      const oversizedImages = []

      for (const imageFile of imageFiles) {
        const size = getFileSize(imageFile)
        if (size > maxSizeBytes) {
          oversizedImages.push({
            path: relativePath(imageFile),
            size: size,
            formattedSize: formatBytes(size),
          })
        }
      }

      const passed = oversizedImages.length === 0
      const score = passed ? 15 : 0

      return {
        passed,
        score,
        maxScore: 15,
        message: passed
          ? `✅ All ${imageFiles.length} image(s) in public/img are under 1MB`
          : `❌ ${oversizedImages.length} image(s) exceed 1MB limit`,
        details:
          oversizedImages.length > 0
            ? [
                "Images exceeding 1MB limit:",
                ...oversizedImages.map(
                  (img) => `${img.path} (${img.formattedSize})`
                ),
                "",
                "💡 Tip: Optimize images using tools like:",
                "  - ImageOptim, TinyPNG, or Squoosh",
                "  - Next.js Image component with proper sizing",
                "  - Convert to WebP format for better compression",
              ]
            : [],
      }
    },
  },
]

// ============================================================================
// RULE RUNNER
// ============================================================================

function runRules() {
  const results = []
  const categoryScores = {}

  // Initialize category scores
  for (const [key, cat] of Object.entries(CONFIG.categories)) {
    categoryScores[key] = { name: cat.name, score: 0, maxScore: 0, rules: [] }
  }

  console.log("\n🔍 Running quality checks...\n")

  for (const rule of RULES) {
    try {
      const result = rule.check()
      results.push({
        ...rule,
        ...result,
      })

      // Update category scores
      if (categoryScores[rule.category]) {
        categoryScores[rule.category].score += result.score
        categoryScores[rule.category].maxScore += result.maxScore
        categoryScores[rule.category].rules.push({
          name: rule.name,
          ...result,
        })
      }

      // Log result
      console.log(`  ${result.message}`)
    } catch (error) {
      console.error(`  ❌ Error running rule "${rule.name}": ${error.message}`)
      results.push({
        ...rule,
        passed: false,
        score: 0,
        maxScore: rule.points,
        message: `❌ Error: ${error.message}`,
        details: [],
      })
    }
  }

  return { results, categoryScores }
}

// ============================================================================
// REPORT GENERATOR
// ============================================================================

function generateReport(results, categoryScores, reactDoctor = null) {
  const totalScore = results.reduce((sum, r) => sum + r.score, 0)
  const maxScore = results.reduce((sum, r) => sum + r.maxScore, 0)
  const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0
  const passed = percentage >= CONFIG.passingScore

  const now = new Date()
  const timestamp = now.toISOString()
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  // Generate grade
  let grade = "F"
  if (percentage >= 90) grade = "A"
  else if (percentage >= 80) grade = "B"
  else if (percentage >= 70) grade = "C"
  else if (percentage >= 60) grade = "D"

  let report = `# 📊 AntiPlayground Quality Score Report

> Generated: ${dateStr}

---

## 🎯 Overall Score

| Metric | Value |
|--------|-------|
| **Score** | ${totalScore}/${maxScore} |
| **Percentage** | ${percentage.toFixed(1)}% |
| **Grade** | ${grade} |
| **Status** | ${passed ? "✅ PASSED" : "❌ FAILED"} |

${
  !passed
    ? `
> ⚠️ **Warning**: Score is below the passing threshold of ${CONFIG.passingScore}%. Please address the issues below.
`
    : ""
}

---

## 📈 Category Breakdown

| Category | Score | Percentage |
|----------|-------|------------|
`

  for (const [, cat] of Object.entries(categoryScores)) {
    const catPercentage =
      cat.maxScore > 0 ? ((cat.score / cat.maxScore) * 100).toFixed(0) : 0
    const emoji = catPercentage >= 80 ? "✅" : catPercentage >= 50 ? "⚠️" : "❌"
    report += `| ${emoji} ${cat.name} | ${cat.score}/${cat.maxScore} | ${catPercentage}% |\n`
  }

  if (reactDoctor) {
    const emoji =
      reactDoctor.percentage >= 75
        ? "✅"
        : reactDoctor.percentage >= 50
          ? "⚠️"
          : "❌"
    report += `| ${emoji} React Doctor | ${reactDoctor.score}/${reactDoctor.maxScore} | ${reactDoctor.percentage}% |\n`
  }

  report += `
---

## 📋 Detailed Results

`

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  for (const [_, cat] of Object.entries(categoryScores)) {
    report += `### ${cat.name}\n\n`

    for (const rule of cat.rules) {
      report += `- ${rule.message}\n`

      if (rule.details && rule.details.length > 0) {
        for (const detail of rule.details) {
          report += `  - ${detail}\n`
        }
      }
    }

    report += "\n"
  }

  report += `---

## 📝 How to Improve

`

  const failedRules = results.filter((r) => !r.passed)

  if (failedRules.length === 0) {
    report += `🎉 **Congratulations!** All checks passed. Keep up the great work!\n`
  } else {
    report += `The following issues need attention:\n\n`

    for (const rule of failedRules) {
      report += `### ${rule.name}\n\n`
      report += `**Description**: ${rule.description}\n\n`
      report += `**Points available**: ${rule.maxScore}\n\n`
      if (rule.details && rule.details.length > 0) {
        report += `**Issues**:\n`
        for (const detail of rule.details) {
          report += `- ${detail}\n`
        }
      }
      report += "\n"
    }
  }

  report += `---

## 🔧 Configuration

- **Passing Score**: ${CONFIG.passingScore}%
- **Rules Count**: ${RULES.length}
- **Total Points**: ${maxScore}

---

*This report is auto-generated by the AntiPlayground Quality Score system.*
*Last updated: ${timestamp}*
`

  return {
    report,
    totalScore,
    maxScore,
    percentage,
    passed,
    grade,
  }
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

async function main() {
  console.log("\n" + "=".repeat(60))
  console.log("  📊 AntiPlayground Quality Score System")
  console.log("=".repeat(60))

  console.log("\n🔬 Running react-doctor...\n")
  const reactDoctor = runReactDoctor()
  if (reactDoctor) {
    console.log(`  ✅ React Doctor: ${reactDoctor.score}/100`)
  } else {
    console.log("  ⚠️ React Doctor: could not parse score")
  }

  const { results, categoryScores } = runRules()
  const { report, totalScore, maxScore, percentage, passed, grade } =
    generateReport(results, categoryScores, reactDoctor)

  // Write report to file
  fs.writeFileSync(CONFIG.outputFile, report, "utf-8")

  // Write JSON with score values only
  const categories = {}
  for (const [key, cat] of Object.entries(categoryScores)) {
    const pct =
      cat.maxScore > 0 ? (cat.score / cat.maxScore) * 100 : 0
    categories[key] = {
      score: cat.score,
      maxScore: cat.maxScore,
      percentage: Math.round(pct * 10) / 10,
    }
  }
  const scoreJson = {
    score: Math.round(percentage * 10) / 10,
    totalScore,
    maxScore,
    categories,
    ...(reactDoctor && {
      reactDoctor: {
        score: reactDoctor.score,
        maxScore: reactDoctor.maxScore,
        percentage: reactDoctor.percentage,
      },
    }),
  }
  fs.writeFileSync(
    CONFIG.jsonOutputFile,
    JSON.stringify(scoreJson, null, 0),
    "utf-8"
  )

  console.log("\n" + "=".repeat(60))
  console.log(`\n  📝 Report saved to: ${relativePath(CONFIG.outputFile)}`)
  console.log(`  📄 JSON saved to: ${relativePath(CONFIG.jsonOutputFile)}`)
  console.log(
    `\n  🎯 Final Score: ${totalScore}/${maxScore} (${percentage.toFixed(1)}%) - Grade: ${grade}`
  )
  console.log(`  📊 Status: ${passed ? "✅ PASSED" : "❌ FAILED"}`)
  console.log("\n" + "=".repeat(60) + "\n")

  // Exit with error code if failed (optional - uncomment to enforce)
  // if (!passed) {
  //   process.exit(1)
  // }
}

main().catch((error) => {
  console.error("❌ Quality score check failed:", error)
  process.exit(1)
})
