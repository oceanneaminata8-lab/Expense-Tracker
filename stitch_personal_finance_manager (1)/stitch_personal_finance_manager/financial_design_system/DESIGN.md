---
name: Financial Design System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45474c'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#545f73'
  primary: '#091426'
  on-primary: '#ffffff'
  primary-container: '#1e293b'
  on-primary-container: '#8590a6'
  inverse-primary: '#bcc7de'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#330002'
  on-tertiary: '#ffffff'
  tertiary-container: '#5a0008'
  on-tertiary-container: '#ff5250'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e3fb'
  primary-fixed-dim: '#bcc7de'
  on-primary-fixed: '#111c2d'
  on-primary-fixed-variant: '#3c475a'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#410004'
  on-tertiary-fixed-variant: '#930013'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h1:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.3'
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  h3:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
The brand personality is anchored in **reliability, precision, and clarity**. As a financial interface, the design system must evoke a sense of security and professional competence while remaining accessible to the user. 

The aesthetic follows a **Modern Corporate** style—a refined evolution of flat design that utilizes subtle depth to establish hierarchy. It prioritizes high information density without clutter, using generous whitespace to reduce cognitive load during complex financial tasks. The emotional response should be one of "calm control," where users feel their data is organized, transparent, and actionable.

## Colors
The palette is strategically divided to provide instant semantic meaning:
- **Primary (Trustworthy Navy):** Used for navigation, headers, and primary actions to reinforce stability.
- **Success (Green):** Specifically reserved for positive financial indicators, income, and growth.
- **Urgent (Red):** Used exclusively for expenses, negative balances, and critical alerts.
- **Background (Neutral Gray):** A soft, cool gray that reduces eye strain and allows white cards to pop.

**Data Visualization:** For charts, a vibrant but coordinated palette of blues, purples, and ambers is used to differentiate data sets without clashing with the primary semantic colors.

## Typography
This design system utilizes **Inter** for its exceptional legibility in data-heavy contexts and its neutral, systematic tone. 

- **Numerical Data:** Tabular figures should be enabled for all financial tables to ensure decimal points and digits align vertically.
- **Hierarchy:** Strong weight differentiation (600/700 for headings, 400 for body) is used to guide the eye through financial statements.
- **Readability:** Line heights are kept generous to prevent "text crowding" in dense reporting views.

## Layout & Spacing
The design system employs a **Fixed Grid** philosophy for desktop layouts to maintain a professional, dashboard-like structure. 

- **Grid:** A 12-column system with 24px gutters. 
- **Margins:** Page margins are set to 40px (lg) on desktop to provide a "breathing room" frame.
- **Rhythm:** An 8px linear scale governs all padding and margins, ensuring vertical and horizontal rhythm is consistent across disparate components.

## Elevation & Depth
This design system uses **Ambient Shadows** on a flat plane to indicate interactability and layering. Shadows are never harsh; they use a low-opacity navy tint (#1E293B at 8-12%) rather than pure black to maintain the "clean" aesthetic.

- **Level 0 (Surface):** The Neutral Gray background.
- **Level 1 (Cards/Sections):** White background with a subtle 1px border (#E2E8F0) or a very soft blur (Y: 2px, Blur: 4px).
- **Level 2 (Dropdowns/Modals):** Increased shadow spread (Y: 8px, Blur: 16px) to indicate physical separation from the dashboard surface.

## Shapes
The shape language is defined by **rounded functionality**. A standard 8px (0.5rem) radius is applied to almost all UI containers including buttons, input fields, and cards.

- **Buttons/Inputs:** 8px radius for a modern, approachable feel.
- **Large Containers:** Can scale up to 16px (1rem) for distinct dashboard modules.
- **Data Points:** Small markers in charts may use 4px or circular shapes for distinction.

## Components
- **Buttons:** Primary buttons use Trustworthy Navy with white text. Success actions (e.g., "Deposit") use Success Green. Secondary buttons use a transparent background with a navy border.
- **Input Fields:** Use a 1px border in a mid-tone gray. On focus, the border shifts to Trustworthy Navy with a soft 2px outer glow.
- **Cards:** The primary container for all data. Always white, with 24px internal padding and an 8px corner radius.
- **Chips/Badges:** Used for transaction categories or status (e.g., "Pending"). These use low-saturation versions of the semantic colors with high-contrast text.
- **Financial Tables:** Clean, no vertical borders. Horizontal dividers are 1px soft gray. Header rows use `label-sm` typography with a subtle background tint.
- **Progress Bars/Charts:** Use Success Green and Urgent Red to visualize budget vs. actuals.