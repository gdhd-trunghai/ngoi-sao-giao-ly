---
version: alpha
name: Duolingo
description: |
  Duolingo's design system embodies playful, accessible learning through vibrant
  colour, friendly typography, and generous whitespace. The brand champions
  approachability and fun—bright greens energize call-to-action elements, while
  a warm palette of accent colours (blues, teals, deep purples) decorates the
  interface with personality without overwhelming clarity. The layout
  prioritizes breathing room between sections, inviting users to explore at
  their own pace. Illustrations and mascots dominate the visual hierarchy,
  supported by clean, modern sans-serif type that feels contemporary yet
  unpretentious. Depth is achieved through colour blocking rather than shadows,
  creating a flat, web-native aesthetic that scales effortlessly across devices.
source:
  url: "https://duolingo.com"
  pagesAnalyzed: 1
  extractedAt: 2026-11-03
  tokensMeasured: true
colors:
  primary: "#0000EE"
  canvas: "#FFFFFF"
  surface-alt: "#58CC02"
  body: "#777777"
  hairline: "#3C3C3C"
  accent-1: "#1CB0F6"
  neutral-1: "#AFAFAF"
typography:
  display-xl:
    fontFamily: nunito
    fontSize: 64px
    fontWeight: 700
    letterSpacing: -1.28px
  display-lg:
    fontFamily: nunito
    fontSize: 48px
    fontWeight: 700
    letterSpacing: 0px
  heading:
    fontFamily: nunito
    fontSize: 32px
    fontWeight: 700
    letterSpacing: 0px
  body-md:
    fontFamily: nunito
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.41
    letterSpacing: 0px
  body-md-tight:
    fontFamily: nunito
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: 0px
  body-md-strong:
    fontFamily: nunito
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.41
    letterSpacing: 0px
  body-sm:
    fontFamily: nunito
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: 0.8px
  button:
    fontFamily: nunito
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0.8px
rounded:
  none: 0px
  xs: 12px
spacing:
  xxs: 12px
  xs: 16px
  sm: 24px
  md: 32px
  lg: 40px
  xl: 48px
  xxl: 64px
  xxxl: 72px
  section: 80px
  band: 96px
elevationStrategy: color-blocking
components:
  button-text:
    textColor: "{colors.accent-1}"
    typography: "{typography.button}"
    padding: "0px 16px 0px 16px"
    rounded: "{rounded.xs}"
    height: 50px
  button-text-sm:
    typography: "{typography.button}"
    textColor: "{colors.neutral-1}"
    height: 17.25px
  navigation:
    typography: "{typography.body-md-tight}"
    textColor: "{colors.hairline}"
    height: 70px
  footer:
    typography: "{typography.body-md-tight}"
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.hairline}"
  link:
    textColor: "{colors.canvas}"
    typography: "{typography.button}"
    padding: "0px 16px 0px 16px"
    rounded: "{rounded.xs}"
  link-sm:
    typography: "{typography.body-md-tight}"
    textColor: "{colors.body}"
breakpoints:
  - width: 375
    containerWidth: 345
    gridColumns: 5
    navLinksVisible: 1
    menuToggleVisible: false
    headingPx: 36
    bodyPx: 17
    sectionPaddingX: 15
  - width: 768
    containerWidth: 503
    gridColumns: 1
    navLinksVisible: 43
    menuToggleVisible: false
    headingPx: 48
    bodyPx: 17
    sectionPaddingX: 0
  - width: 1024
    containerWidth: 503
    gridColumns: 1
    navLinksVisible: 43
    menuToggleVisible: false
    headingPx: 48
    bodyPx: 17
    sectionPaddingX: 0
  - width: 1280
    containerWidth: 988
    gridColumns: 1
    navLinksVisible: 43
    menuToggleVisible: false
    headingPx: 64
    bodyPx: 17
    sectionPaddingX: 0
  - width: 1440
    containerWidth: 988
    gridColumns: 1
    navLinksVisible: 43
    menuToggleVisible: false
    headingPx: 64
    bodyPx: 17
    sectionPaddingX: 0
coverage:
  stylesheetsBlocked: true
  responsiveMeasured: true
  archetypesDetected: 0
  archetypesUnnamed: 0
  statesFound: 23
  gradientsFound: 0
  semanticRampDeclared: false
  rolesUnassigned: 5
---

# Ngôi Sao Giáo Lý design system

## Current web app

The app uses a bright notebook style. Reuse the tokens in `apps/web/app/app.css` for color, typography, and spacing.

| Role | Surface | Ink or detail |
| --- | --- | --- |
| Page and sheets | `#FBF8EC`, `#FFFFFF` | `#263248`, muted `#52617A`, decorative border `#D6DFEA` |
| Primary action and selection | `#2F6FED`, `#E8F0FF` | White on blue, `#1E3F9A` on light blue, focus `#1F55C7` |
| Account and quiz introductions | `#CCF3FF` | `#263248` or `#174D76` |
| Correct answer | `#D9FF9C` | `#245B12`, edge `#568D25` |
| Needs review | `#FFDDCB` | `#A12F25`, edge `#BB503C` |
| Score, reward, and brand mark | `#FFD65C` | `#614000` |

- Use Lora 700 for page and section headings. Use Be Vietnam Pro 400 for reading and 600 for controls and labels.
- Use faint ruling on introduction sheets. Give introduction and result sheets a folded corner and a small offset shadow.
- Give question cards a paper background, a 1px status-colored edge, and four equal rounded corners, with no shadow. Use one semantic palette for cards, graded answers, and feedback. Pair status colors with labels and use symbols on cards.
- Use two question columns below 768px and three from 768px. Keep a single main content column.
- Keep visible keyboard focus, 50px minimum button height, and labeled controls. Use Lucide outline icons for new interface actions.
- Scale enabled controls to 102% over 140ms when the pointer supports hover and reduced motion is off.
- Use blue for primary actions and progress, deep blue for links, and light blue for selected answers, results, and the footer.
- Start in the system color scheme; a footer button switches between light and dark, stored in `localStorage` and applied as `data-theme` on `<html>`.
- Dark mode redefines only color tokens in `apps/web/app/app.css`: navy page `#121A2A`, sheets `#1B2538`, selection `#22335A`, ink `#E8EDF7`, links `#A9C4FF`.
- Use `--color-on-primary`, not `--color-paper`, for text on `--color-primary`. Use the non-color tokens in `apps/web/app/app.css` instead of literal values: [Design tokens](docs/reference/design-tokens.md).

## Duolingo reference

The front matter and numbered sections below document the historical design reference. The current app follows the guidance above.

## 1. Visual Theme & Atmosphere

Bold headlines, rounded controls, and bright accents give Duolingo's learning interface a playful tone.
Illustrations and mascots lead, with generous spacing and colour-blocked sections.

## 2. Color Palette & Roles

### Primary

- **Primary / Brand** (`{colors.primary}`, `#0000EE`): Primary CTAs, brand marks, and active states.

### Accent Colors

- **Link Accent** (`#A5ED6E`): Inline links and highlighted text.
- **Accent Blue** (`{colors.accent-1}`, `#1CB0F6`): Illustrations and secondary visual elements.
- **Accent Dark Purple** (`#100F3E`): Character masks, badges, and illustrations.
- **Accent Navy** (`#000437`): Hero backgrounds and layered visuals.
- **Accent Teal** (`#042C60`): Secondary illustrations and UI details.

### Neutral Scale

- **Canvas** (`{colors.canvas}`, `#FFFFFF`): Default page background.
- **Surface Alt** (`{colors.surface-alt}`, `#58CC02`): Green section bands, including the footer.
- **Ink** (`#4B4B4B`): Headings and prominent labels.
- **Body** (`{colors.body}`, `#777777`): Secondary body text.
- **Hairline** (`{colors.hairline}`, `#3C3C3C`): 1px borders, dividers, and strokes.
- **Neutral** (`{colors.neutral-1}`, `#AFAFAF`): Secondary UI, disabled states, and tertiary text.

### Theme Palette

The light palette was measured on the reference site. The dark palette was derived from it.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#FFFFFF` | `#090916` |
| Surface | `#58CC02` | `#181824` |
| Raised surface | `#57C705` | `#242430` |
| Text | `#4B4B4B` | `#F5F5FE` |
| Muted text | `#777777` | `#9B9BA6` |
| Border | `#3C3C3C` | `#30303B` |
| Accent | `#0000EE` | `#6969FF` |
| Accent foreground | `#FFFFFF` | `#090916` |
| Focus ring | `#0000EE` | `#4141FF` |
| Elevation | Shadow | Border and surface |

Light theme contrast falls below 4.5:1 for muted text on the background (4.48:1) and text on the surface (4.18:1).

## 3. Typography Rules

### Font Family

**Primary:** `Nunito` (rounded sans-serif), used for all text
Fallback stack: `Nunito, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Display XL | Nunito | 64px | 700 | Not measured | −1.28px | Main headlines (h1) |
| Display LG | Nunito | 48px | 700 | Not measured | 0px | Large section headings; measured on h2 |
| Heading | Nunito | 32px | 700 | Not measured | 0px | Mid-size headings and prominent labels |
| Body MD | Nunito | 17px | 400 | 1.41 | 0px | Primary body text; comfortable reading line-height |
| Body MD Tight | Nunito | 17px | 400 | 1.18 | 0px | Condensed body text for links |
| Body MD Strong | Nunito | 17px | 700 | 1.41 | 0px | Bold body text |
| Body SM | Nunito | 15px | 700 | 1.33 | 0.8px | Uppercase UI labels; expanded tracking for emphasis |
| Button | Nunito | 15px | 700 | 1.15 | 0.8px | Uppercase button text |

### Principles

- Use `Nunito` for all text, headings and UI copy alike; differentiate by size and weight.
- Use `text-transform: uppercase` for buttons, navigation labels, and small UI text. Use sentence case for body copy.

## 4. Component Stylings

### Icons

- Use Lucide outline icons for interface actions and navigation. Reserve illustrations and mascots for brand imagery.
- Import each icon by name from `lucide-react`. Use the same icon for the same action across components.
- Let icons inherit the control's foreground color through `currentColor` and keep the default stroke weight.
- Hide decorative icons from assistive technology. Give icon-only buttons and links an accessible name on the control.

### Buttons

#### Primary Button

- **Background:** `{colors.primary}` (`#0000EE`)
- **Text Color:** `#FFFFFF` (white)
- **Font:** `{typography.button}` (15px, weight 700, Nunito, uppercase, 0.8px letter-spacing)
- **Padding:** `0px 16px` (horizontal padding only; height managed by line-height)
- **Border Radius:** `{rounded.xs}` (12px)
- **Border:** None
- **Height:** 50px
- **Width:** 330px
- **Line Height:** normal (1.15 per measured button style)
- **Hover State:** `background-color: rgb(104, 182, 49)`, `color: #FFFFFF`, `text-decoration: underline`
- **Focus State:** `outline: rgb(0, 0, 0) solid 2px`

#### Secondary Button (Text Variant)

- **Background:** transparent (`rgba(0, 0, 0, 0)`)
- **Text Color:** `{colors.accent-1}` (`#1CB0F6`)
- **Font:** `{typography.button}` (15px, weight 700, Nunito, uppercase)
- **Padding:** `0px 16px`
- **Border Radius:** `{rounded.xs}` (12px)
- **Border:** 2px solid transparent
- **Height:** 50px
- **Width:** 330px
- **Hover State:** `background-color: rgb(30, 174, 219)`, `color: #FFFFFF`, `border-color: rgb(30, 174, 219)`
- **Focus State:** `outline: rgb(0, 0, 0) solid 2px`

#### Text Button (Tertiary)

- **Background:** transparent
- **Text Color:** `{colors.neutral-1}` (`#AFAFAF`)
- **Font:** `{typography.body-sm}` (15px, weight 700, uppercase, 0.8px letter-spacing)
- **Padding:** 0px
- **Border Radius:** 0px
- **Border:** None
- **Height:** 17.25px
- **Hover State:** `opacity: 0.7`, `border-color: rgb(136, 136, 136)`, `color: rgb(51, 51, 51)`
- **Disabled State:** `opacity: 0.7`

### Links

#### Default Link

- **Background:** transparent
- **Text Color:** `#FFFFFF` (white, typically on coloured backgrounds)
- **Font:** `{typography.button}` (15px, weight 700, Nunito, uppercase, 0.8px letter-spacing)
- **Padding:** `0px 16px`
- **Border Radius:** `{rounded.xs}` (12px)
- **Height:** 50px
- **Width:** 330px
- **Hover State:** `color: rgb(86, 86, 86)`, `text-decoration: none`, `background-color: #FFFFFF`
- **Focus State:** `outline: rgb(0, 0, 0) solid 2px`
- **Focus-Visible State:** `outline: rgb(0, 0, 0) solid 2px`

#### Small Link

- **Background:** transparent
- **Text Color:** `{colors.body}` (`#777777`)
- **Font:** `{typography.body-md}` (17px, weight 400, Nunito, line-height 1.41)
- **Padding:** 0px
- **Border Radius:** 0px
- **Height:** auto (27.77px measured)
- **Hover State:** `color: rgb(31, 150, 219)`, `text-decoration: none`, `background-color: #FFFFFF`
- **Focus State:** `outline: rgb(0, 0, 0) solid 2px`

### Navigation

#### Header Navigation

- **Background:** transparent
- **Text Color:** `{colors.hairline}` (`#3C3C3C`)
- **Font:** `{typography.body-md}` (17px, weight 400, Nunito, line-height 1.41)
- **Padding:** 0px
- **Border Radius:** 0px
- **Height:** 70px
- **Width:** 988px (at 1280px+ viewport)
- **Border:** None

### Footer

#### Footer Container

- **Background:** `{colors.surface-alt}` (`#58CC02`)
- **Text Color:** `{colors.hairline}` (`#3C3C3C`)
- **Font:** `{typography.body-md}` (17px, weight 400, Nunito, line-height 1.41)
- **Padding:** 0px
- **Border Radius:** 0px
- **Height:** Full viewport height; flexible based on content

### Measured Interaction States

| Target | State | CSS |
| --- | --- | --- |
| Other | Hover | `color: rgb(31, 150, 219)` |
| Other | Focus | `outline: rgb(0, 0, 0) solid 2px` |
| Other | Disabled | `opacity: 0.7` |
| Other | Active | `background-color: rgba(66, 133, 244, 0.1)` |
| Link | Hover | `color: rgb(86, 86, 86)` |
| Link | Focus, focus-visible | `outline: rgb(0, 0, 0) solid 2px` |
| Button | Hover | `opacity: 1`, `text-decoration: underline` |
| Button | Focus | `outline: rgb(0, 0, 0) solid 2px` |
| Input | Focus | `outline: rgb(0, 0, 0) auto 1px` |

## 5. Layout Principles

### Spacing System

Duolingo uses an 8px base unit scaled into a ten-step system:

- **`{spacing.xxs}`** (12px): Tight padding within small UI elements (e.g. button padding)
- **`{spacing.xs}`** (16px): Standard horizontal padding for buttons and form inputs
- **`{spacing.sm}`** (24px): Breathing room between small UI blocks
- **`{spacing.md}`** (32px): Standard section padding; separates major content zones
- **`{spacing.lg}`** (40px): Large spacing between related sections
- **`{spacing.xl}`** (48px): Extra-large gaps; used between major page sections
- **`{spacing.xxl}`** (64px): Generous spacing for hero regions and visual breaks
- **`{spacing.xxxl}`** (72px): Rare; reserved for major compositional pauses
- **`{spacing.section}`** (80px): Padding-y for full-width content sections
- **`{spacing.band}`** (96px): Maximum spacing; used for full-width alternating background bands

Use at least `{spacing.section}` (80px) between sections. Use `{spacing.band}` (96px) for full-width alternating bands.

### Border Radius Scale

- **`{rounded.none}`** (0px): Square corners for the footer, navigation, and large containers.
- **`{rounded.xs}`** (12px): Rounded corners for buttons and links.

### Border Widths

- **Thin** (1px): Applied to form inputs for subtle definition
- **Medium** (2px): Applied to dividers and secondary borders; creates visual separation with substance

## 6. Depth & Elevation

Use colour blocking for depth. The green footer contrasts with the white canvas.

| Level | Treatment | Use |
| --- | --- | --- |
| Base (flat) | No shadow; white background | Primary content, forms, body copy |
| Blocked (elevated) | `{colors.surface-alt}` (`#58CC02`) background | Footer and section bands |
| Hover / active | `rgba(66, 133, 244, 0.08)` to `rgba(255, 255, 255, 0.32)` overlays | Interactive controls |

### Opacity Levels

- **Full** (1.0): Default state for all interactive elements and primary content
- **Reduced** (0.8): Measured on one hover variant; used for subtle emphasis shifts
- **Disabled** (0.7): Applied to disabled buttons and tertiary states for de-emphasis

### Z-index / Layering

- **Base** (z-index: 2): Standard document flow for all content and interactive elements

## 7. Design Rules

- Reserve `{colors.primary}` for high-intent CTAs. Use `{colors.accent-1}` for secondary text buttons.
- Keep decorative accent colours out of status indicators.
- Keep button dimensions consistent and use at least `{spacing.xxs}` (12px) for inset padding.
- Keep keyboard focus visible on every interactive control.

## 8. Responsive Behavior

### Breakpoints

Use one content column at every breakpoint. Center it from tablet up and keep section bands full width.

| Breakpoint | Viewport | Content Width | Heading Size | Body Size | Side Padding |
| --- | --- | --- | --- | --- | --- |
| Mobile | 375px | 345px | 36px | 17px | 15px |
| Tablet | 768px | 503px | 48px | 17px | 0px |
| Desktop | 1024px | 503px | 48px | 17px | 0px |
| Large | 1280px | 988px | 64px | 17px | 0px |
| XL | 1440px | 988px | 64px | 17px | 0px |

### Touch Targets

- **Buttons:** 50px high and 330px wide. Use the full available width on mobile and cap it at 330px.
- **Text links:** Use `0px 16px` padding where specified in the link styles.

## 9. Known Gaps

- The extraction covered only the public landing page. Styles may differ behind sign-in.
- Cross-origin stylesheets may have limited what the extraction could measure.
- Loading, feedback, and multi-select states were outside the observed interaction patterns.
- No semantic colours were measured for error, success, warning, or info.
- Display XL and Display LG have no measured line height. Test line height in context.
- The extraction found no gradients, mesh backgrounds, decorative textures, or multi-level shadow system.
