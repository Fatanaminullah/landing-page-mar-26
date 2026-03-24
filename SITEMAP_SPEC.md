# Page Sitemap Specification

> **Purpose (Antikode workflow):** LLM-friendly deliverable from PM to all divisions (Design, Frontend, Content, QA, etc.). Use this document to define the site’s page structure and sections so any division—or an agent—can consume it for their scope: e.g. Design for screens and components, Frontend for routes and file structure, Content for copy per page/section, QA for test coverage. One source of truth, multiple consumers.

**Version:** 1.0  
**Last updated:** 2026-02-05

---

## About this document

This file is a **handoff from PM / Product** to other divisions (e.g. Design, Frontend, Content, QA). It defines:

1. **Page list** — Which pages/screens exist, their URL paths, and whether the URL has a variable part (e.g. a slug).
2. **Dynamic routes** — For pages with variable URLs, the parameter name, type, and meaning.
3. **Sections per page** — For each page, the list of section names in order (top to bottom).

Use it to align on scope: which pages exist, how they are addressed (URLs), and what structure (sections) each page has. Each division can use this in their own way (e.g. build routes, design screens, plan content, define test cases).

---

## 1. Page list

Every row = one page/screen. **Page ID** is the stable key to use when reading **Sections per page** below.

| Page ID     | Route path     | Dynamic segment | Notes                    |
| ----------- | -------------- | --------------- | ------------------------ |
| home        | `/`            | —               | Landing, hero + sections |
| our-story   | `/our-story`   | —               | About / company story    |
| blog        | `/blog`        | —               | Blog listing             |
| blog-detail | `/blog/[slug]` | slug            | Single post by slug      |
| contact     | `/contact`     | —               | Contact form             |

- **Route path** = URL path for the page.
- **Dynamic segment** = name of the variable part in the URL (e.g. `slug` for `/blog/hello-world`). Use `—` when the page has no variable part.

---

## 2. Dynamic routes

Only for pages whose URL has a variable part. Describes the parameter name, type, and meaning.

| Page ID     | Param name | Type   | Example value | Description        |
| ----------- | ---------- | ------ | ------------- | ------------------ |
| blog-detail | slug       | string | hello-world   | Blog post URL slug |

---

## 3. Sections per page

For each **Page ID**, the section names in order (top to bottom). Section names are custom labels—they describe the structure of each page.

### home
- hero-banner
- feature-grid
- cta-block

### our-story
- page-header
- timeline
- team-grid
- cta-block

### blog
- page-header
- blog-list
- pagination

### blog-detail
- article-header
- article-body
- related-posts
- cta-block

### contact
- page-header
- contact-form
- map-embed

---

## Guide for authors (PM / Product)

When you maintain this document:

1. **Page list:** One row per page. **Page ID** = lowercase, hyphenated (e.g. `blog-detail`). **Route path** = URL starting with `/`. For URLs with a variable part (e.g. blog post slug), write e.g. `/blog/[slug]` and put the parameter name in **Dynamic segment**.
2. **Dynamic routes:** Add one row per page whose URL has a variable part; set param name, type, and a short description.
3. **Sections per page:** For every Page ID, add a `### <page-id>` heading and under it list section names one per line, top to bottom. Section names are free-form—describe each part of the page.

This file is the single source of truth for which pages exist, how they are addressed (URLs), and which sections each page contains.
