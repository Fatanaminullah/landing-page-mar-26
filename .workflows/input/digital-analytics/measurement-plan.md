# Digital Analytics Workflow — Input Contract

**Version:** 1.0  
**Last Updated:** 2026-02-23  
**Audience:** Digital Analytics team (and product/campaign owners) submitting campaign or product flows for measurement planning.

---

## Purpose

This document defines the **input contract** for the Digital Analytics measurement workflow. All inputs submitted to generate a **Campaign Brief** and **Measurement Plan** (including event taxonomy, dataLayer spec, GTM/GA4 guidance) **must** follow this format. Submissions that do not conform may be rejected or returned for completion.

The workflow produces:

- `brief.md` — Campaign/product brief (overview, objectives, user flow, product rules).
- `measurement-plan.md` — Full measurement plan (funnel, events, dataLayer, GTM, GA4, UTM, audiences, dashboards).
- `screen-ui/` — Numbered screen references (screenshots) aligned to the flow.

---

## How to Use This Contract

1. **Copy** the structure below into a new document (e.g. `input-mcd-hampers-eid2026.md`).
2. **Fill** every **Required** section; **Optional** sections improve output quality.
3. **Attach** screen assets as specified in **Section 10**.
4. **Validate** using the checklist at the end before submitting.

---

## Contract Structure

---

### Section 1: Campaign / Product Metadata — **Required**

Provide a short table with the following items. Use `-` or "TBD" only where the value is truly unknown; prefer concrete values.

| Field | Description | Example |
|-------|-------------|---------|
| **Campaign / Product Name** | Official name | McD Hampers - Bagi Rasa, Bagi Makna |
| **Tagline or Subtitle** | Short campaign line (if any) | Bagi Rasa, Bagi Makna |
| **Platform** | Where the experience runs | McDonald's Indonesia Mobile App (WebView / In-App) |
| **Analytics / Tagging Tools** | Planned or existing stack | GA4 + Google Tag Manager (dataLayer) |
| **Payment Method** | How users pay (e.g. loyalty points, card, none) | MyM Rewards Points (loyalty points only) |
| **Delivery / Fulfilment** | How the user or recipient gets the outcome | Digital vouchers via claim link (no physical delivery) |
| **Season / Time Context** | Campaign period or season | Eid al-Fitr 2026 / Ramadan 1447 H |

---

### Section 2: Campaign Overview — **Required**

One short paragraph (2–5 sentences) describing:

- What the campaign or product is.
- Who it is for and what they can do.
- The main value or emotion (e.g. gifting, sharing, redemption).

**Format:** Plain markdown paragraph(s).

**Example:**

> **McD Hampers – Bagi Rasa, Bagi Makna** is a seasonal digital gifting experience that allows MyM Rewards members to transform their reward points into a meaningful Eid gesture. Users can send curated McDonald's hampers as digital vouchers, complete with a personalized greeting card, and share them via a simple link. The campaign reframes rewards from transactional benefits into an emotional expression of sharing and togetherness.

---

### Section 3: Campaign Objectives — **Required**

A bullet list of 3–7 business or product objectives (what you want to achieve or measure).

**Format:** Markdown list with bold for key terms where helpful.

**Example:**

- Enable users to **gift McDonald's rewards** to friends and family
- Increase **emotional engagement** with MyM Rewards during Eid
- Encourage **organic sharing** outside the McDonald's ecosystem
- Expand reward usage beyond self-redemption

---

### Section 4: Core Experience Principles — **Optional**

A short list of 2–5 principles that guide the user experience (e.g. "Effortless Gifting", "Personal but Brand-Safe"). These help align the brief and measurement plan with product intent.

**Format:** Numbered or bullet list; one line per principle, optional one-sentence explanation.

---

### Section 5: High-Level User Flow — **Required**

A single, linear flow in 4–10 steps. Use clear labels (e.g. "Discover Campaign → Choose Hampers → Customize Card → Pay → Share Link").

**Format:** One line with arrows between steps, or a short bullet list.

**Example:**

Discover Campaign → Choose Hampers → Customize Greeting Card → Pay with MyM Rewards → Share Claim Link → Recipient Claims Hampers

---

### Section 6: Detailed User Flow — **Required**

For **each** step in the high-level flow, provide a subsection with:

- **Step number and title** (e.g. "1. Campaign Entry & Onboarding").
- **What the user sees and does** (2–4 sentences).
- **Key notes:** CTAs (exact button/link labels), important UI elements, and any rules (e.g. "Points deducted only after confirmation").
- **Error or alternate paths** (if any), e.g. "If balance is insufficient, show error and block payment."

Include **all** steps that have a distinct screen or state (including success, error, and confirmation modals).

**Format:** Markdown headings `### N. Step Title` and subsections **Key Notes:** and **Rules / Clarifications:** as needed.

**Example (abbreviated):**

### 1. Campaign Entry & Onboarding

Users land on a dedicated campaign screen with the message "Bagi Rasa, Bagi Makna." MyM Rewards balance is visible. A carousel may show onboarding content.

**Key Notes:**
- CTA: **Buat Hampers Sekarang**
- MyM Rewards balance visible

### 2. Choose Hampers Set

Users browse a carousel of Hampers Sets. Each set has a fixed MyM Rewards cost and fixed composition. CTA: **Lihat Isi Hampers**.

…

(Continue for every step, including confirmation modals, success screens, and error states.)

---

### Section 7: Key Product Rules Summary — **Required**

A bullet list of 4–10 **fixed product or business rules** that affect measurement (e.g. "Hampers are digital vouchers, not physical delivery", "Payment is MyM Rewards only", "Distribution via shareable claim links").

**Format:** Markdown bullets. Be explicit so the measurement plan can define events and properties correctly.

---

### Section 8: Strategic Value — **Optional**

A short paragraph or bullets on why this campaign matters for the brand or business. Used to enrich the brief and prioritise KPIs.

---

### Section 9: Business Questions This Data Will Answer — **Required**

A list of 5–15 concrete questions that the measurement plan should enable (e.g. "How many users enter the campaign vs. complete a hamper send?", "Where is the biggest drop-off?", "Which hamper sets are most popular?", "What % of payment attempts fail due to insufficient points?").

**Format:** Numbered list or table with optional "Data Source" column.

**Example:**

1. How many users enter the campaign vs. complete a hamper send?
2. Where is the biggest drop-off in the journey?
3. Which hamper sets are most popular?
4. What % of payment attempts fail due to insufficient points?
5. Do users share the claim link, and through which channel?

---

### Section 10: UI / Screen Assets — **Required**

Provide one **screen reference per distinct screen or state** in the flow (including modals and error screens).

**Naming convention:**  
`{order}.{short-slug}.png` (or `.jpg`), where:

- `{order}` = 1-based index matching the **detailed user flow** (e.g. 1 = first step, 10 = error screen).
- `{short-slug}` = lowercase, hyphenated (e.g. `landing-page-onboarding`, `pilih-hampers`, `konfirmasi-bayar-mympoin`, `gagal`).

**Examples:**  
`1.landing-page-onboarding.png`, `2.pilih-hampers.png`, `8.konfirmasi-bayar-mympoin.png`, `10.gagal.png`.

**Format:** Either:

- A table listing **Order**, **Screen name**, **Filename**, and optional **Notes**, or  
- A bullet list: `- 1. Landing Page — 1.landing-page-onboarding.png`

**Requirements:**

- One asset per step/screen that has a unique UI.
- Files must be attached in the same submission (or linked in a way the workflow can access).
- Format: PNG or JPG.

---

### Section 11: Technical Context — **Optional**

If you have constraints or preferences, specify:

- **Event naming:** e.g. `object_action`, lowercase, underscores; no `ga_` / `google_` prefix.
- **Primary conversion:** e.g. "Hamper successfully sent" → event `hamper_sent_success`.
- **Secondary conversions:** e.g. "Claim link shared".
- **PII / compliance:** e.g. "No full recipient name in events; first name only acceptable."
- **Platform specifics:** e.g. "WebView + native; events must fire in both."

If omitted, the workflow will apply defaults consistent with GA4/GTM best practices.

---

## Validation Checklist (Complete Before Submitting)

- [ ] **Section 1:** All required metadata fields filled (or explicitly marked TBD).
- [ ] **Section 2:** Campaign overview paragraph is complete and clear.
- [ ] **Section 3:** At least 3 campaign objectives listed.
- [ ] **Section 5:** High-level flow matches the steps in Section 6.
- [ ] **Section 6:** Every user-facing screen/state has a step (including success, error, confirmation modal).
- [ ] **Section 7:** Product rules are listed and unambiguous.
- [ ] **Section 9:** At least 5 business questions listed.
- [ ] **Section 10:** Screen assets provided and filenames follow `{order}.{short-slug}.png` (or `.jpg`); order matches Section 6.
- [ ] Document is in Markdown (`.md`) and readable without broken links or placeholders (unless marked TBD).

---

## Submission

- **Format:** One Markdown file that follows this contract, plus a folder or list of screen assets (Section 10).
- **Naming:** e.g. `input-{campaign-or-product-slug}.md` and `screen-ui/` (or equivalent).
- **Where:** As defined by your team’s workflow (e.g. shared drive, ticket attachment, or repo path). The workflow agent will consume this input and write to `.workflows/output/digital-analytics/`.

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-23 | Initial input contract for agentic digital-analytics workflow. |
