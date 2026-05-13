---
name: Academic Enterprise Excellence
colors:
  surface: '#f7fafc'
  surface-dim: '#d7dadc'
  surface-bright: '#f7fafc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f6'
  surface-container: '#ebeef0'
  surface-container-high: '#e5e9eb'
  surface-container-highest: '#e0e3e5'
  on-surface: '#181c1e'
  on-surface-variant: '#43474e'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eef1f3'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#455f88'
  primary: '#002045'
  on-primary: '#ffffff'
  primary-container: '#1a365d'
  on-primary-container: '#86a0cd'
  inverse-primary: '#adc7f7'
  secondary: '#1960a3'
  on-secondary: '#ffffff'
  secondary-container: '#7db6ff'
  on-secondary-container: '#00477f'
  tertiary: '#00213e'
  on-tertiary: '#ffffff'
  tertiary-container: '#003762'
  on-tertiary-container: '#58a2f0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#adc7f7'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#2d476f'
  secondary-fixed: '#d3e4ff'
  secondary-fixed-dim: '#a2c9ff'
  on-secondary-fixed: '#001c38'
  on-secondary-fixed-variant: '#004881'
  tertiary-fixed: '#d2e4ff'
  tertiary-fixed-dim: '#9fcaff'
  on-tertiary-fixed: '#001d37'
  on-tertiary-fixed-variant: '#00497e'
  background: '#f7fafc'
  on-background: '#181c1e'
  surface-variant: '#e0e3e5'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  headline-sm:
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
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1440px
  gutter: 24px
---

## Brand & Style

The design system is engineered for high-stakes educational environments, prioritizing **Authority, Efficiency, and Clarity**. It serves a dual audience: administrative staff requiring data density and students seeking a frictionless academic journey. 

The aesthetic follows a **Corporate Modern** approach. It leverages the stability of traditional academic institutions while incorporating the streamlined UX of modern SaaS platforms. The emotional response is one of institutional trust and professional competence. Key principles include:
- **Pragmatic Minimalism:** Every element serves a functional purpose; decorative flourishes are replaced by purposeful whitespace.
- **Structured Information:** Data is organized in logical hierarchies to reduce cognitive load during complex administrative tasks.
- **Refined Interactivity:** Interactions feel deliberate and "heavy" in a premium sense, using subtle transitions to signify state changes without distracting the user.

## Colors

The palette is anchored in a high-contrast foundation to ensure WCAG AA accessibility and a sense of "Institutional Blue."

- **Primary (#1a365d):** Used for global navigation, headers, and primary branding elements. It evokes the stability of a traditional university.
- **Secondary (#2b6cb0):** Reserved for primary interactive elements like buttons and active states. It provides a more modern, "tech-forward" accent.
- **Surface & Background (#f7fafc):** The canvas is a very light cool gray, which reduces eye strain compared to pure white while maintaining a clean, "digital paper" feel.
- **Accents:** Tertiary blues are used for data visualization and subtle link states, while semantic greens and reds are strictly reserved for system feedback and grade indicators.

## Typography

The design system utilizes **Inter** exclusively to capitalize on its exceptional legibility at small sizes and its neutral, systematic character.

- **Scale:** A tight typographic scale ensures that data-heavy dashboards remain readable. 
- **Hierarchy:** We use font weight (600/700) rather than color shifts to denote hierarchy, maintaining a professional and serious tone.
- **Data Density:** For tabular data and registration forms, `body-sm` is the standard to allow for maximum information density without sacrificing clarity.
- **Labels:** Small-caps labels are used for metadata and table headers to provide a distinct visual layer from the primary content.

## Layout & Spacing

This design system employs a **Fixed-Fluid Hybrid Grid**. On desktop, the main content area is capped at 1440px to prevent excessive line lengths in course descriptions, while the sidebar remains fixed at 280px.

- **Rhythm:** A strict 8px spacing system is used. Card padding is consistently set to `md` (24px) to ensure "generous whitespace."
- **Breakpoints:**
  - **Desktop (1024px+):** 12-column grid. Permanent left-hand navigation.
  - **Tablet (768px - 1023px):** 8-column grid. Collapsible sidebar.
  - **Mobile (<767px):** 4-column grid. Bottom navigation or hamburger menu.
- **Alignment:** All forms and data tables are left-aligned to mimic traditional document reading patterns, enhancing the "trustworthy" and "organized" feel.

## Elevation & Depth

To maintain a "clean" and "modern" feel, the design system avoids heavy drop shadows. Instead, it uses **Ambient Shadows** and **Tonal Layering**.

- **Z-Index Strategy:**
  - **Level 0 (Background):** Solid `#f7fafc`.
  - **Level 1 (Cards/Content):** White surface with a very subtle, diffused shadow (0px 2px 4px rgba(26, 54, 93, 0.05)).
  - **Level 2 (Hover States/Popovers):** Slightly more pronounced shadow to indicate interactivity (0px 10px 15px rgba(26, 54, 93, 0.1)).
  - **Level 3 (Modals):** High elevation with a 20% opacity backdrop blur to keep the user focused on the task.
- **Borders:** Subtle 1px borders in a light gray-blue (#e2e8f0) are used to define table rows and input fields, rather than relying on shadow alone.

## Shapes

The shape language is **Soft and Professional**. 

- **Standard Radius:** 0.25rem (4px) is the standard for inputs and buttons, providing a precise, technical feel.
- **Large Radius:** 0.5rem (8px) is used for course cards and main container sections to add a touch of modern approachability.
- **Interactive Elements:** Buttons maintain the standard radius to look "clickable" but serious. Circular shapes are reserved exclusively for user avatars and notification badges.

## Components

### Buttons & Actions
- **Primary:** Filled Academic Blue (#2b6cb0) with white text. High contrast, slightly rounded.
- **Secondary:** Outlined Deep Navy (#1a365d) for less critical actions like "Save Draft."
- **Ghost:** Text-only with primary color for navigation within cards or lists.

### Course Cards
- **Structure:** A white surface with an 8px top-border accent of the primary color. Contains a `headline-sm` title, a `label-caps` category tag, and a progress bar for student views.
- **Interaction:** Entire card area is clickable, with a lift-on-hover effect (Level 2 elevation).

### Forms & Inputs
- **Labels:** Always positioned above the input field for maximum legibility.
- **Inputs:** White background with a 1px #e2e8f0 border. On focus, the border shifts to Academic Blue with a 2px soft glow.
- **Feedback:** Inline error messages in #c53030 with a small icon for accessibility.

### Navigation
- **Primary Sidebar:** Deep Navy (#1a365d) background with white icons and text. Active states use a solid white left-indicator bar and a subtle opacity increase on the background.
- **Breadcrumbs:** Used extensively at the top of every page to facilitate "easy navigation" within deep academic hierarchies.

### Specialized Components
- **Status Badges:** Small pills with low-saturation backgrounds (e.g., light green background with dark green text) for "Enrolled," "Completed," or "Pending" statuses.
- **Grade Tables:** Zebra-striped rows using the background color (#f7fafc) for every second row to assist eye-tracking across data points.