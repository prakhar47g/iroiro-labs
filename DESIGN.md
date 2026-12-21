---
version: alpha
name: Iroiro
description: |
  Iro Iro's design system embodies a philosophy of restraint, craft, and
  considered materiality. The visual language is rooted in understated
  elegance—clean typography, generous whitespace, and a neutral palette that
  lets handwoven textiles and product photography take centre stage. The
  interface avoids visual noise, favouring direct navigation and clear
  typography over decorative elements. There is a museum-like quality to the
  presentation: minimal borders, sharp angles (no rounded corners), and a
  deliberate use of surface-colour blocking rather than shadows to create depth.
  This system prioritizes legibility and the human hand—typefaces carry
  personality through their precise letterforms, and interactions are subtle yet
  intentional. The overall impression is of a luxury craft brand that respects
  the viewer's intelligence and time.
source:
  url: "https://iroiro.in"
  pagesAnalyzed: 6
  extractedAt: 2026-12-17
  tokensMeasured: true
colors:
  primary: "#EFEFEF"
  canvas: "#F9F8F8"
  surface: "#B8B5B7"
  on-primary: "#222222"
  ink: "#000000"
  body: "#0F0E0E"
  accent-1: "#B0C7D3"
  neutral-1: "#3F3F3F"
  neutral-2: "#171717"
typography:
  display:
    fontFamily: "Forma DJR Display"
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 1.52px
  heading-lg:
    fontFamily: "Forma DJR Text"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.6px
  heading-md:
    fontFamily: "Forma DJR Text"
    fontSize: 29px
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: 0.58px
  heading-sm:
    fontFamily: "Forma DJR Text"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 1px
  heading-xs:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
    letterSpacing: 0.26px
  body-xs:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.26px
  body-xs-loose:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.26px
  body-xs-2:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
    letterSpacing: 0.13px
  body-xs-forma-djr-micro:
    fontFamily: "Forma DJR Micro"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.92
    letterSpacing: 0.26px
  body-xs-strong:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.54
    letterSpacing: 0.26px
  body-xs-3:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.54
    letterSpacing: 0.26px
  button-xs:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 400
    letterSpacing: 0px
  button-xs-2:
    fontFamily: "Forma DJR Text"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.13px
  code:
    fontFamily: ui-monospace
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
    letterSpacing: 0.26px
rounded:
  none: 0px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 36px
  xxxl: 44px
  section: 52px
  band: 84px
borderWidths:
  thin: 1px
shadows:
  sm: "rgba(15, 14, 14, 0.15) 0px 4px 20px 0px"
  md: "rgb(15, 14, 14) 0px 0px 0px 0px inset"
elevationStrategy: progressive
themes:
  derived: dark   # the other theme is the site's measured palette
  light:
    bg: "#F9F8F8"
    surface: "#B8B5B7"
    surfaceRaised: "#B1AEB0"
    text: "#000000"
    textMuted: "#0F0E0E"
    border: "#DBDADA"
    accent: "#898989"
    accentFg: "#000000"
    focusRing: "#EFEFEF"
    elevation: shadow
  dark:
    bg: "#0F0F10"
    surface: "#1D1D1E"
    surfaceRaised: "#29292A"
    text: "#FEFEFE"
    textMuted: "#A3A3A4"
    border: "#353536"
    accent: "#EFEFEF"
    accentFg: "#0B0B0C"
    focusRing: "#EFEFEF"
    elevation: "border+surface"
gradients:
  - context: section
    kind: linear
    value: "linear-gradient(rgb(249, 248, 248) 0px, rgb(249, 248, 248) 110px, rgb(249, 248, 248) 110px, rgb(249, 248, 248) 110px)"
components:
  button-primary:
    typography: "{typography.heading-xs}"
    textColor: "{colors.body}"
    height: 52px
    padding: "16px 24px 16px 24px"
    boxShadow: "{colors.primary} 0px 0px 0px 1px inset"
    backgroundColor: "{colors.primary}"
  button-text:
    typography: "{typography.button-xs}"
    textColor: "{colors.ink}"
    height: 16px
  button-text-lg:
    typography: "{typography.heading-xs}"
    textColor: "{colors.ink}"
    height: 52px
    padding: "16px 24px 16px 24px"
    boxShadow: "{colors.ink} 0px 0px 0px 1px inset"
  card:
    typography: "{typography.heading-xs}"
    textColor: "{colors.body}"
    backgroundColor: "{colors.canvas}"
  card-sm:
    typography: "{typography.heading-xs}"
    textColor: "{colors.body}"
  link:
    typography: "{typography.heading-xs}"
    textColor: "{colors.canvas}"
    backgroundColor: "{colors.surface}"
  link-2:
    typography: "{typography.heading-xs}"
    textColor: "rgb(6, 6, 6)"
    backgroundColor: "{colors.accent-1}"
states:
  button-disabled:
    target: button
    state: disabled
    opacity: 0.5
  button-focus-visible:
    target: button
    state: focus-visible
    outline: none
  button-hover:
    target: button
    state: hover
    opacity: 0.8
    backgroundColor: transparent
  other-focus-visible:
    target: other
    state: focus-visible
    outline: none
  other-active:
    target: other
    state: active
    transform: "scale(0.9)"
  link-hover:
    target: link
    state: hover
    textDecoration: underline
  nav-hover:
    target: nav
    state: hover
    backgroundColor: transparent
  other-hover:
    target: other
    state: hover
    textColor: "{colors.body}"
    textDecoration: underline
  link-focus-visible:
    target: link
    state: focus-visible
    outline: "currentcolor solid 1px"
    outlineColor: currentcolor
    outlineWidth: 1px
breakpoints:
  - width: 375
    containerWidth: 345
    gridColumns: 2
    navLinksVisible: 15
    menuToggleVisible: true
    headingPx: 26
    bodyPx: 13
    sectionPaddingX: 0
  - width: 768
    containerWidth: 223
    gridColumns: 4
    navLinksVisible: 15
    menuToggleVisible: true
    headingPx: 41
    bodyPx: 13
    sectionPaddingX: 0
  - width: 1024
    containerWidth: 308
    gridColumns: 4
    navLinksVisible: 15
    menuToggleVisible: true
    headingPx: 54
    bodyPx: 13
    sectionPaddingX: 0
  - width: 1280
    containerWidth: 393
    gridColumns: 4
    navLinksVisible: 15
    menuToggleVisible: true
    headingPx: 68
    bodyPx: 13
    sectionPaddingX: 0
  - width: 1440
    containerWidth: 447
    gridColumns: 4
    navLinksVisible: 15
    menuToggleVisible: true
    headingPx: 76
    bodyPx: 13
    sectionPaddingX: 0
coverage:
  statesFound: 61
  gradientsFound: 1
  rolesUnassigned: 3
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: true
  semanticRampDeclared: false
---

# Design System Inspired by Iro Iro

## 1. Visual Theme & Atmosphere

Iro Iro's design system embodies a philosophy of restraint, craft, and considered materiality. The visual language is rooted in understated elegance—clean typography, generous whitespace, and a neutral palette that lets handwoven textiles and product photography take centre stage. The interface avoids visual noise, favouring direct navigation and clear typography over decorative elements. There is a museum-like quality to the presentation: minimal borders, sharp angles (no rounded corners), and a deliberate use of surface-colour blocking rather than shadows to create depth. This system prioritizes legibility and the human hand—typefaces carry personality through their precise letterforms, and interactions are subtle yet intentional. The overall impression is of a luxury craft brand that respects the viewer's intelligence and time.

**Key Characteristics**

- Minimal, craft-forward aesthetic with no decorative ornamentation
- Sharp, 90-degree corners throughout (zero border radius)
- Colour depth created through surface blocking, not shadows
- Typography as primary visual hierarchy tool
- Generous negative space and restrained layout
- Neutral palette with strategic use of off-white and near-black
- Museum-quality presentation of product and content
- Interaction subtlety: understated hover states and no aggressive visual feedback

## 2. Color Palette & Roles

### Primary

- **Primary / Brand** (`{colors.primary}` — `#EFEFEF`): Off-white brand accent used for primary CTA buttons, active states, and subtle brand emphasis. Sits between canvas and neutral surfaces, creating soft but clear visual distinction.

### Neutral Scale

- **Canvas** (`{colors.canvas}` — `#F9F8F8`): Default page background. Almost imperceptibly warmer than pure white, providing a breathing space for content without feeling stark.
- **Surface** (`{colors.surface}` — `#B8B5B7`): Mid-tone neutral used for card and panel backgrounds, creating intermediate depth between canvas and darker text.
- **On Primary** (`{colors.on-primary}` — `#222222`): Label and secondary text colour on brand surfaces. Provides sufficient contrast against `#EFEFEF` while remaining softened.
- **Neutral Accent 1** (`{colors.neutral-1}` — `#3F3F3F`): Medium-dark neutral for secondary text and muted UI elements.
- **Neutral Accent 2** (`{colors.neutral-2}` — `#171717`): Deep near-black, reserved for high-contrast secondary typography and borders.

### Ink & Body Text

- **Ink** (`{colors.ink}` — `#000000`): Pure black used for headings and primary heading text. Delivers maximum contrast and visual weight.
- **Body** (`{colors.body}` — `#0F0E0E`): Near-black body copy colour, marginally softer than pure black to reduce glare on body text while maintaining legibility.

### Accent & Decorative

- **Accent Decorative** (`{colors.accent-1}` — `#B0C7D3`): Soft blue-grey without assigned UI role. Appears in product swatch previews and decorative contexts only. Treat as optional visual flourish.

### Semantic / Status

No error, success, warning, or info colours are declared by the site. The system does not expose a semantic status colour ramp.

## 3. Typography Rules

### Font Family

**Primary:** Forma DJR Text
- Fallback: `-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif`

**Display:** Forma DJR Display
- Used for heroic scale typography; a distinct weight and tracking personality from text versions.

**Micro:** Forma DJR Micro
- Reserved for specialized small text; carries different line height and tracking characteristics.

**Code:** `ui-monospace`
- Fallback: `Courier New, monospace`
- Used for product codes and technical references.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Display | Forma DJR Display | 76px | 400 | 1.0 | -0.6px | Heroic scale; negative tracking creates visual tension. Measured on `<h2>` |
| Heading Large | Forma DJR Text | 30px | 400 | 1.0 | -0.6px | Section headers; also carries negative tracking for compact presence |
| Heading Medium | Forma DJR Text | 29px | 400 | 1.14 | 0.58px | Product titles and major subsections; measured on heading element |
| Heading Small | Forma DJR Text | 20px | 400 | 1.5 | 1.0px | Subsection headers; more letterspacing suggests slower reading rhythm |
| Heading XS | Forma DJR Text | 13px | 400 | 1.54 | 0.26px | Small caps and labels; consistent with body rhythm. Measured on `<h1>`, `<h3>`, `<h4>` |
| Body Base | Forma DJR Text | 13px | 400 | 1.54 | 0.26px | Standard paragraph text; comfortable reading pace |
| Body Base Loose | Forma DJR Text | 13px | 400 | 1.2 | 0.26px | Alternative body rhythm with tighter line height; used in select contexts |
| Body Base Tight | Forma DJR Text | 13px | 400 | 1.1 | -0.26px | Compact body text; measured on `<body>` with negative tracking |
| Body Strong | Forma DJR Text | 13px | 500 | 1.54 | 0.26px | Emphasized body text; weight bump without size change |
| Body XS (Forma Micro) | Forma DJR Micro | 13px | 400 | 1.92 | 0.26px | Footnotes and secondary small text; distinctive line height suggests different reading context |
| Button | Forma DJR Text | 13px | 400 | 1.0 (20px visual) | 0.13px | CTA and interactive labels; tight line height for compact buttons. See also Button XS variant |
| Code | ui-monospace | 13px | 400 | 1.54 | 0.26px | Technical reference text (e.g. product SKUs); inherits body baseline rhythm |

### Principles

- **Negative tracking on display sizes** (`-0.6px` on 76px and 30px roles) creates a compressed, luxury feeling and reduces perceived size inflation at large scales.
- **Precise letterspacing** varies by role; body and micro text carry `0.26px` or `-0.26px`, while buttons and headings use `0.13px` to `1.0px` for distinct reading cadences.
- **Line height ratios** are generous in body contexts (1.54 on 13px = comfortable reading) but compressed in display (1.0 on 76px = architectural density).
- **Weight consistency**: Only body-strong and one button variant use weight 500; all other roles remain 400, maintaining typographic restraint.
- **Font family switching** (Text / Display / Micro) signals hierarchy and context, not just size or weight—each family carries distinct spacing traits.

## 4. Component Stylings

### Buttons

**Primary Button**
- Background: `{colors.primary}` (`#EFEFEF`)
- Text Color: `{colors.body}` (`#0F0E0E`)
- Padding: `16px 24px`
- Font Size: `13px`
- Font Weight: 400
- Line Height: 20px (1.54)
- Letter Spacing: 0.13px
- Border: `1px solid {colors.primary}` (inset effect via box-shadow)
- Border Radius: `0px` (sharp corners)
- Height: 52px
- Hover State: Text color changes to `{colors.on-primary}` (`#222222`); maintain background
- Focus State: Outline applied; see Interaction States

**Secondary Button (Text)**
- Background: Transparent (`rgba(0, 0, 0, 0)`)
- Text Color: `{colors.ink}` (`#000000`)
- Padding: `0px` (text-only, no visual container)
- Font Size: 13px
- Font Weight: 400
- Border: None
- Border Radius: `0px`
- Hover State: Text-decoration underline; opacity may reduce to 0.6

**Secondary Button (Text Large)**
- Background: Transparent (`rgba(0, 0, 0, 0)`)
- Text Color: `{colors.ink}` (`#000000`)
- Padding: `16px 24px`
- Font Size: 13px
- Font Weight: 400
- Line Height: 20px
- Border: `1px solid {colors.ink}` (inset via box-shadow)
- Border Radius: `0px`
- Height: 52px
- Hover State: Opacity 0.8; background remains transparent

**Button Hover & Focus**
- Hover on primary: Opacity shifts, text colour may shift to on-primary
- Focus Visible: Outline solid 2px currentcolor (colour inherited from text); no border radius override
- Disabled: Opacity 0.5
- Active: Scale 0.9

### Cards & Containers

**Default Card**
- Background: `{colors.canvas}` (`#F9F8F8`)
- Text Color: `{colors.body}` (`#0F0E0E`)
- Padding: `0px` (cards are full-bleed content areas)
- Border: None
- Border Radius: `0px`
- Box Shadow: None (depth via colour, not shadow)
- Hover State: `transform: translateY(calc(-1 * var(--hover-lift-amount)))` or `scale(var(--hover-scale-amount))` (subtle lift or zoom; exact amount not extracted)

**Card Alternate (Small)**
- Background: Transparent (`rgba(0, 0, 0, 0)`)
- Padding: `0px`
- Border: None
- Border Radius: `0px`
- Used for overlay or transparent panel contexts

### Inputs & Forms

**Text Input**
- Background: `{colors.canvas}` (`#F9F8F8`)
- Text Color: `{colors.body}` (`#0F0E0E`)
- Border: `1px solid` (colour: inherited from foreground; thin weight)
- Border Radius: `0px`
- Padding: Inferred from standard form spacing; not explicitly extracted
- Hover State: Border colour and background may shift; background becomes `rgb(var(--color-foreground-rgb) / var(--opacity-5))`
- Focus State: Box shadow applied (`var(--input-box-shadow-focus)`); background becomes `rgb(var(--color-foreground-rgb) / var(--opacity-85))`
- Disabled State: Border and background colour shift to `var(--input-disabled-border-color)` and `var(--input-disabled-background-color)`; text colour becomes `var(--input-disabled-text-color)`

### Navigation

**Primary Navigation Links**
- Text Color: `{colors.body}` (`#0F0E0E`)
- Text Decoration: None (underline on hover)
- Font Size: 13px
- Font Weight: 400
- Padding: Inferred from layout spacing
- Hover State: Text-decoration underline; opacity may adjust to 0.65 or full visibility (varies by link context)
- Link hover on surface: Color `rgb(0, 0, 0)` with opacity 1

**Navigation Container**
- Background: Transparent (`rgba(0, 0, 0, 0)`)
- Border: None
- Hover State: Background remains transparent; text decoration and opacity change only

### Links

**Default Link**
- Text Color: `{colors.body}` (`#0F0E0E`)
- Text Decoration: None (underline on hover)
- Font Size: 13px
- Font Weight: 400
- Hover State: Text-decoration underline; colour may shift; opacity 1
- Focus Visible: Outline `1px solid currentcolor`
- Link on surface layer: Text color `{colors.canvas}` (`#F9F8F8`)

## 5. Layout Principles

### Spacing System

**Base Unit:** 4px (`{spacing.xxs}`)

**Scale:**
- `{spacing.xxs}` = 4px — Micro adjustments; not typically applied to major layout
- `{spacing.xs}` = 8px — Tight spacing between inline elements
- `{spacing.sm}` = 12px — Small gaps between related components
- `{spacing.md}` = 16px — Standard component padding; default button and input spacing
- `{spacing.lg}` = 20px — Medium separations between sections
- `{spacing.xl}` = 24px — Larger gaps; button padding and major component spacing
- `{spacing.xxl}` = 36px — Section breaks and significant visual separations
- `{spacing.xxxl}` = 44px — Substantial padding around major content blocks
- `{spacing.section}` = 52px — Inter-section spacing; content block separation
- `{spacing.band}` = 84px — Major band and hero section spacing; maximum visual breathing room

**Usage Context:**
- Buttons and form inputs: `{spacing.md}` to `{spacing.xl}` (16–24px padding)
- Section margins: `{spacing.section}` to `{spacing.band}` (52–84px between major content areas)
- Inline element gaps: `{spacing.xs}` to `{spacing.sm}` (8–12px)

### Grid & Container

- **Max Width:** 1440px (at desktop breakpoints)
- **Column Strategy:** Flexible; shifts from 2 columns at 375px to 4 columns at 768px and beyond
- **Content Column Width (measured):**
  - 375px viewport: 345px content width
  - 768px viewport: 223px content width
  - 1024px viewport: 308px content width
  - 1280px viewport: 393px content width
  - 1440px viewport: 447px content width
- **Section Padding:** 0px horizontal padding across all breakpoints (content bleeds to viewport edge or is managed via inner wrapper)

### Whitespace Philosophy

Whitespace is deliberate and functional, not incidental. The system uses full-width sections with internal padding and generous inter-section spacing to create rhythm and emphasis. The 84px band spacing ensures major content areas breathe; smaller 52px section spacing allows tighter grouping of related content. Canvas colour (`#F9F8F8`) is used to extend whitespace into surface definition rather than creating hard dividing lines—depth comes from surface colour shift, not borders or shadows.

### Border Radius Scale

- `{rounded.none}` = 0px — All interactive and surface elements use sharp 90-degree corners. No rounded corners anywhere in the system; this is a defining characteristic of the brand.

### Border Widths

- **Thin:** 1px — Used on input fields, button inset borders (via box-shadow), and secondary text borders. The only border width in the system.

## 6. Depth & Elevation

### Shadow Strategy

| Level | Treatment | Use |
|---|---|---|
| Flat (Base) | None; depth via colour only | Cards, body sections, default state |
| Hover (Slight) | `transform: translateY(calc(-1 * var(--hover-lift-amount)))` or subtle `scale()` | Card hover; barely perceptible lift |
| Modal | `rgba(15, 14, 14, 0.15) 0px 4px 20px 0px` | Modals and overlays; single soft shadow |
| Input Focus | `var(--input-box-shadow-focus)` (inferred as subtle glow) | Form input focus state |
| Inset (Button) | `rgb(239, 239, 239) 0px 0px 0px 1px inset` or `rgb(0, 0, 0) 0px 0px 0px 1px inset` | Primary and secondary buttons; defines boundary without external shadow |

**Elevation Philosophy:**

The system employs a **colour-blocking** strategy rather than progressive shadow layering. Depth is suggested primarily through surface colour transitions (canvas to surface to darker neutrals) and strategic use of a single shadow type for modals. Interactive lift (on card hover) is so subtle it may be imperceptible; the visual language prioritizes flatness and materiality over dimensional stacking. The single modal shadow (`rgba(15, 14, 14, 0.15) 0px 4px 20px 0px`) is soft and diffuse, reinforcing the craft-forward aesthetic rather than creating harsh separation.

### Opacity Levels

- **3%** (`0.03`) — Barely perceptible overlay; possibly used for subtle decorative or accessibility layers
- **5%** (`0.05`) — Minimal background tint on hover states for inputs
- **8%** (`0.08`) — Subtle hover tint on interactive elements
- **15%** (`0.15`) — Modal shadow opacity; visible but not aggressive
- **32%** (`0.32`) — Moderate opacity for secondary or muted content
- **35%** (`0.35`) — Sub-dominant text or decorative opacity
- **40%** (`0.40`) — Foreground-based opacity for borders and reduced-emphasis text
- **60%** (`0.60`) — Substantial opacity for secondary text; still readable
- **68%** (`0.68`) — Near-full opacity; hover or interactive state emphasis
- **70%** (`0.70`) — High opacity for active or hovered elements

### Z-index / Layering

| Layer | Z-index | Context |
|---|---|---|
| Base | 1 | Default stacking; page content |
| Base Elevated | 2 | Slightly lifted elements (cards, panels) |
| Base More Elevated | 4 | Further lifted (sticky headers, secondary overlays) |
| Base Much Elevated | 8 | Significantly raised (tooltips, popovers) |
| Dropdown | 10 | Dropdown menus and select panels |
| Dropdown Elevated | 12 | Elevated dropdowns or nested popover menus |
| Dropdown More Elevated | 14 | Further dropdown escalation (cascading menus) |
| Dropdown Much Elevated | 16 | Highest dropdown tier; ensures menus appear above modals if needed |

No explicit modal or toast z-index values were extracted; use context to infer placement above dropdowns (z-index 20+) if modals are present.

## 7. Do's and Don'ts

### Do

- **Use sharp 90-degree corners** (`0px` border radius) on all interactive elements, containers, and surfaces. This is non-negotiable to the brand identity.
- **Prioritize colour-blocking for depth** rather than shadows. Use surface colour shifts (canvas → surface → darker neutrals) to create visual hierarchy.
- **Employ precise letter spacing** on typography roles. Negative tracking on display sizes (76px: `-0.6px`, 30px: `-0.6px`) is essential for the luxury feel.
- **Maintain generous whitespace**, especially vertical breathing room between sections (`{spacing.section}` = 52px to `{spacing.band}` = 84px).
- **Use inset box-shadow on buttons** to define boundaries without external shadows; this keeps the interface grounded.
- **Keep hover states subtle**—opacity reductions (0.6–0.8), underlines on text, and barely perceptible transforms (scale 0.9, translateY lift). Avoid aggressive colour shifts or large scale changes.
- **Respect the neutral palette**; use `{colors.primary}` (`#EFEFEF`) sparingly for high-priority CTAs, never as background wash.
- **Build with hand-crafted typographic precision**; the Forma DJR font family (Text / Display / Micro variants) is intentional and carries meaning through its family switching, not just size or weight changes.
- **Test navigation collapse** at the measured breakpoints (375px menu toggle appears; nav links remain visible across all measured sizes until below 375px, though exact collapse point not provided).

### Don't

- **Do not use rounded corners anywhere**. No `border-radius` beyond `0px`, even on badges, tabs, or decorative elements.
- **Do not add decorative shadows or blur effects** beyond the single modal shadow (`rgba(15, 14, 14, 0.15) 0px 4px 20px 0px`). The system is intentionally flat.
- **Do not round letter spacing** on display sizes; `-0.6px` is exact, not an approximation.
- **Do not use a semantic status colour ramp** (error/success/warning). The site does not expose these roles; invent them only if explicitly needed for new features, in which case validate against the brand first.
- **Do not over-pad containers**. Cards and sections use `0px` padding internally; spacing comes from the layout system, not individual component padding.
- **Do not apply aggressive hover transforms** (e.g. scale 1.1, rotate, large translateY). Keep interactions subtle; suggested maximum is `scale(0.9)` on click and minimal translateY on card hover.
- **Do not mix font families without intent**. Forma DJR Text is primary; use Display for heroic scale only, and Micro for specialized small text. Avoid switching unnecessarily mid-hierarchy.
- **Do not add borders or dividers** unless extracted data shows them. The system prioritizes surface colour and whitespace over explicit boundaries.
- **Do not assume a light/dark mode exists**. Only the measured palette is canonical; any dark mode variant is derived and not shipped by the brand.

## 8. Responsive Behavior

### Breakpoints

| Breakpoint | Width | Content Column | Grid Columns | Nav Links Visible | Menu Toggle | Largest Heading Size | Body Size | Section Padding X |
|---|---|---|---|---|---|---|---|---|
| Mobile Small | 375px | 345px | 2 | Yes (15) | Yes | 26px | 13px | 0px |
| Tablet | 768px | 223px | 4 | Yes (15) | Yes | 41px | 13px | 0px |
| Tablet Large | 1024px | 308px | 4 | Yes (15) | Yes | 54px | 13px | 0px |
| Desktop | 1280px | 393px | 4 | Yes (15) | Yes | 68px | 13px | 0px |
| Desktop XL | 1440px | 447px | 4 | Yes (15) | Yes | 76px | 13px | 0px |

**Key Observations:**
- Navigation remains visible across all measured sizes; no breakpoint shows link count drop to 0 or true hamburger-only state (menu toggle present but nav links persist).
- Largest heading (display role) scales progressively: 26px → 41px → 54px → 68px → 76px.
- Body copy remains constant at 13px across all breakpoints.
- Content column width varies (345px → 223px → 308px → 393px → 447px), suggesting flexible inner grid or max-width constraints per breakpoint, not uniform scaling.
- Section padding X is `0px` everywhere, indicating full-width sections with internal wrapper control.

### Touch Targets

No explicit touch target sizes were extracted. Infer from button height (52px) and standard padding:
- Minimum interactive element: 48–52px height (buttons measure 52px)
- Minimum width: Inferred from button padding (24px L/R) + text width
- Spacing between interactive elements: `{spacing.sm}` to `{spacing.md}` (12–16px minimum)

### Collapsing Strategy

- **Typography:** Display heading collapses from 76px (1440px) to 26px (375px); other headings scale proportionally.
- **Layout:** Grid shifts from 4 columns at 768px+ to 2 columns at 375px. Content column width is recalculated per breakpoint rather than uniformly scaled.
- **Navigation:** Remains visible at all measured sizes (no collapse to menu-only state observed).
- **Spacing:** Section padding X stays at `0px` (no reduction); vertical spacing presumably adjusts via media queries but exact values not extracted.
- **Images:** Product photography and hero images adapt to container width; exact image scaling rules not measured.

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA Background:** Primary (`#EFEFEF`) — use on "Add to Bag", "Shop", and main CTAs
- **CTA Text on Primary:** Body (`#0F0E0E`) or On Primary (`#222222`) — ensure contrast
- **Canvas / Page Background:** Canvas (`#F9F8F8`) — default page background and card surfaces
- **Heading & Bold Text:** Ink (`#000000`) — maximum contrast for display sizes
- **Body Copy:** Body (`#0F0E0E`) — standard paragraph text, slightly softer than pure black
- **Secondary Text:** Neutral 1 (`#3F3F3F`) or Body (`#0F0E0E`) — muted information
- **Input & Form Fields:** Canvas (`#F9F8F8`) background with `1px` border, body text
- **Secondary Button:** Transparent background, Ink (`#000000`) text, `1px` inset border
- **Accent / Optional:** Accent Decorative (`#B0C7D3`) — product swatches only; not a UI role

### Iteration Guide

1. **Sharp corners are law**: Every element—buttons, cards, inputs, modals—must have `border-radius: 0px`. Do not round any corner for any reason.

2. **Typography precision matters**: Letter spacing is exact on display sizes (`-0.6px`). Do not approximate or round; negative tracking at large scale is a defining trait. Use Forma DJR Display for 76px heroic text.

3. **Colour-block for depth, not shadow**: Surfaces shift from `#F9F8F8` (canvas) → `#B8B5B7` (surface) → darker neutrals. The only shadow is modal (`rgba(15, 14, 14, 0.15) 0px 4px 20px 0px`). Never add drop shadows to cards or containers.

4. **Buttons are inset-bordered, not filled**: Primary buttons use `box-shadow: inset 0 0 0 1px` to define edge, not external stroke. Background is `#EFEFEF`; text is `#0F0E0E`.

5. **Spacing system is hierarchical**: Use `{spacing.section}` (52px) and `{spacing.band}` (84px) for major separations. Buttons and inputs use `{spacing.md}` to `{spacing.xl}` (16–24px) padding. Never invent intermediate spacing values.

6. **Navigation does not collapse to hamburger**: Menu toggle and nav links coexist across measured breakpoints. If a true mobile hamburger is needed, it is not covered by this extraction.

7. **Hover states are restrained**: Opacity reductions (0.6–0.8), underline on text links, `scale(0.9)` on click, `translateY` lift on cards (amount variable). No colour shift, no large transforms, no aggressive visual feedback.

8. **Neutrals are the palette**: Off-white (`#EFEFEF`), canvas (`#F9F8F8`), and blacks (`#000000`, `#0F0E0E`). The soft blue (`#B0C7D3`) is decorative only; do not use it as a UI role.

9. **Font family switching signals hierarchy**: Forma DJR Text (default), Forma DJR Display (heroic 76px), Forma DJR Micro (special small text). Do not substitute; each family carries intentional spacing and weight traits.

10. **Responsive layout scales content, not spacing**: Section padding X remains `0px` across all breakpoints. Heading sizes scale (76px ↔ 26px), body stays 13px, and grid columns shift (4 → 2). Content column width is recalculated per breakpoint, not uniformly shrunk.

## 10. Known Gaps

- **Interaction states not captured**: No explicit `:hover`, `:focus`, or `:active` CSS was readable for most components. The extracted interaction data is incomplete; hover text colour shifts, button opacity changes, and input focus shadows are inferred from stylesheet variables rather than live observation. Test actual hover/focus behaviour against a live site instance.

- **No semantic status colours**: The site does not declare error, success, warning, or info colour roles. If your implementation requires these states, they must be designed from first principles outside this system.

- **Dark mode / theme variants not measured**: Only a single light theme was observed. Any dark mode or alternate colour scheme is not canonical to this extraction; do not assume a shipped dark mode exists.

- **Menu collapse behaviour unclear**: Navigation links remain visible at all extracted breakpoints (375px–1440px). The exact point at which a hamburger menu becomes necessary (if ever) is not defined. A menu toggle is present but its interaction with the navigation list is unspecified.

- **Image and media responsiveness**: Product photography scaling, art direction at different viewports, and lazy-load / placeholder behaviour were not measured. Provide image breakpoint strategy separately.

- **Form states beyond hover/focus**: Input disabled, error, success, and readonly states use CSS variable references that were not fully resolved. Implement these using extracted patterns but verify contrast and readability.

- **Animation / transition timing**: No `transition` or `animation` CSS was extracted. Hover and interaction timing is unknown; apply sensible defaults (200–300ms) and validate against brand expectations.

- **Exact modal and tooltip positioning**: Z-index layering was extracted, but modal overlay opacity, backdrop-filter, and exact stacking order relative to dropdowns are not defined.

- **Breakpoint-specific typography sizing**: Only five viewport widths were measured (375px, 768px, 1024px, 1280px, 1440px). Typography sizes at intermediate viewports (e.g. 600px) are not known; interpolate or step sizes at measured breakpoints only.

- **Surfaces behind authentication / paywalled content**: Only 6 public pages were analysed. Any UI patterns, colours, or interactions on protected surfaces (login, account, checkout) were not captured.

- **CSS custom property fallbacks**: Many extracted properties reference CSS variables (e.g. `var(--color-primary-hover)`, `var(--input-box-shadow-focus)`). The fallback values for these variables were not captured; use extracted hex/shadow values where available, or test against live site.
