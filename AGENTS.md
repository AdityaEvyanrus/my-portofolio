# AGENTS.md

## Project identity

This repository is a reusable creative portfolio template built with React, TypeScript, Vite, and React Compiler.

The project has two main responsibilities:

1. Render a professional creative portfolio from structured portfolio data.
2. Provide a `/buat-template` data-entry experience for non-technical users that produces portfolio data and asset paths.

The repository itself does not need to clone, provision, or duplicate projects automatically. New portfolio instances may be created by the team manually by duplicating the project when needed.

## Core architecture

Keep these concerns separate:

- `data`: user portfolio content and normalized asset references.
- `template`: the visual presentation and reusable sections.
- `generator`: the form and data-entry workflow.
- `animations`: reusable animation utilities and orchestration.
- `components`: presentational and interaction components.
- `types`: canonical TypeScript types for the portfolio schema.

Do not put visual configuration inside user content unless it is explicitly part of the product schema.

The JSON data is the contract between the generator and the renderer.

## Technology rules

Primary stack:

- React
- TypeScript
- Vite
- React Compiler
- Tailwind CSS
- GSAP
- Motion for React (`motion/react`)
- Three.js
- React Three Fiber
- Drei when it materially simplifies R3F work
- Lenis only when smooth scrolling is actually needed
- Lucide React for interface icons

Use the current official documentation for API decisions. Do not rely on remembered APIs when an integration is version-sensitive.

Official documentation:

- React Compiler: https://react.dev/learn/react-compiler
- Vite: https://vite.dev/guide/
- GSAP: https://gsap.com/docs/v3/
- Motion for React: https://motion.dev/docs/react
- Three.js: https://threejs.org/docs/
- React Three Fiber: https://r3f.docs.pmnd.rs/

## Animation responsibility

Use the smallest suitable tool.

### CSS

Use CSS transitions and keyframes for simple effects:

- color changes
- opacity changes
- simple transform transitions
- simple hover states

### Motion for React

Use Motion for React for React-native declarative interaction:

- component entrance and exit
- hover and tap gestures
- layout changes
- local scroll reveal
- small interactive UI transitions

Import from `motion/react`.

### GSAP

Use GSAP for timeline-driven and scroll-driven choreography:

- complex hero sequences
- coordinated section timelines
- ScrollTrigger-based scenes
- parallax systems
- controlled sequencing across multiple DOM elements

Use React-safe cleanup patterns such as GSAP context or the official React integration. Never leave ScrollTrigger instances, event listeners, or animation loops attached after a component unmounts.

### Three.js and React Three Fiber

Use R3F for actual 3D scenes and WebGL content.

Use Three.js directly only when the lower-level API is genuinely required.

Keep 3D scenes isolated from normal DOM layout so they can be disabled or simplified on constrained devices.

Do not introduce 3D only because it is technically possible. Every 3D element must support the portfolio's visual narrative or interaction.

## React Compiler rules

Do not add `React.memo`, `useMemo`, or `useCallback` reflexively.

Prefer clear React code first and allow React Compiler to optimize supported patterns. Add manual memoization only when there is a demonstrated reason or when required by a specific integration.

Do not restructure components merely to satisfy hypothetical compiler optimizations.

## TypeScript rules

- Prefer explicit domain types for portfolio data.
- Avoid `any`.
- Avoid broad index signatures when a concrete object type is possible.
- Use discriminated unions for variant fields when needed.
- Keep parser, validation, and renderer types aligned.
- Do not duplicate the same portfolio interfaces in multiple files.

The canonical portfolio schema should live in one place and be imported by both generator and renderer code.

## Data contract

Dynamic sections must use arrays.

Expected dynamic sections include:

- gallery
- education
- experience
- skills
- languages
- certificates

Use stable, predictable field names. Do not encode presentation-specific class names, pixel positions, or animation values in portfolio content.

Asset paths must be relative to a known asset root and must not depend on the user's local machine path.

Example concept:

```text
public/
  assets/
    profile/
    gallery/
    certificates/
```

JSON should reference web paths such as `/assets/profile/profile.jpg`, not `C:\Users\...` or `/home/...`.

## Generator rules

The `/buat-template` flow is a form, not a JSON editor.

Requirements:

- clear section grouping
- add/remove controls for repeatable sections
- image previews
- validation for required values
- file type and size validation
- no sensitive credentials
- safe normalization of text and links
- preview before export

The user should be able to add multiple education, experience, skill groups, gallery images, and certificates without editing code.

The generator should produce deterministic structured data.

## Design system

Use CSS variables or a centralized theme token file for colors and visual rules.

Reference palette extracted from `referensi-template.html` (Dark Cyber-Editorial style):

- `bg`: `#0a0a0a` (Deep void obsidian black)
- `fg`: `#ED5724` (Electric ember orange)
- `fg-dim`: `rgba(237, 87, 36, 0.5)`
- `fg-faint`: `rgba(237, 87, 36, 0.08)`
- `text`: `#f0ece4` (Warm bone off-white)
- `text-dim`: `rgba(240, 236, 228, 0.45)`
- `border`: `rgba(240, 236, 228, 0.08)`
- `mono`: `'Space Mono', 'Courier New', monospace`
- `sans`: `'JetBrains Mono', 'Space Mono', monospace`

Primary palette recommendation:

```text
--bg: #0a0a0a;
--fg: #ED5724;
--fg-dim: rgba(237, 87, 36, 0.5);
--fg-faint: rgba(237, 87, 36, 0.08);
--text: #f0ece4;
--text-dim: rgba(240, 236, 228, 0.45);
--border: rgba(240, 236, 228, 0.08);
--mono: 'Space Mono', monospace;
--sans: 'JetBrains Mono', monospace;
```

Default visual direction:

- dark cyber-editorial
- expressive & high contrast
- technical monospaced and brutalist accents
- noise grain texture overlay
- corner plus brackets (`+`)
- vertical grid lines with traveling upward light pulses
- horizontal laser scanlines
- ambient floating particles
- mouse-following glowing radial orb
- rotating geometric badges (8-point star & compass)
- text scramble hover interactions (`*&@#%$-_:/;!?+=<>`)
- split-character kinetic typography
- image clip-path reveals & hover parallax zoom
- 3-panel curtain page transitions

Avoid generic startup gradients, excessive glassmorphism, random floating blobs, and gratuitous 3D.

## Accessibility and responsive behavior

Every interactive element must remain usable with keyboard navigation.

Respect `prefers-reduced-motion`.

Animation must never prevent reading, scrolling, navigation, or form completion.

The website must remain useful without WebGL.

Provide a reduced-motion and reduced-effects path for mobile or constrained hardware.

Images require meaningful `alt` text unless they are purely decorative.

## Performance rules

- Prefer transforms and opacity for frequent animation.
- Avoid animating layout properties when a transform can achieve the same result.
- Lazy-load large images and heavy 3D assets where practical.
- Avoid loading a 3D scene on pages that do not need it.
- Do not create animation loops in render functions.
- Avoid unnecessary React state for values that can stay outside the React render cycle.
- Keep WebGL geometry and texture counts reasonable.
- Test on low-power mobile hardware before calling an effect production-ready.

## File structure recommendation

```text
src/
  components/
    ui/
    layout/
    sections/
  data/
  generator/
    components/
    hooks/
    lib/
  animations/
    gsap/
    motion/
  three/
    scenes/
    materials/
  types/
  lib/
  styles/
  App.tsx
  main.tsx

public/
  assets/
    profile/
    gallery/
    certificates/

AGENTS.md
SKILL.md
PRD.md
```

Do not create folders solely for theoretical future features.

## Development workflow

Before implementing a major feature:

1. Read `PRD.md`.
2. Read the relevant section of `SKILL.md`.
3. Identify whether the change affects the schema.
4. Implement the smallest coherent slice.
5. Verify TypeScript and build output.
6. Verify responsive behavior.
7. Verify reduced-motion behavior for animation work.

When changing the portfolio schema, update the schema type, sample data, generator mapping, and renderer consumers in the same change.

## What not to do

- Do not introduce a backend unless the product requirements explicitly change.
- Do not build automatic project cloning.
- Do not make the JSON itself the primary user interface.
- Do not bind form fields directly to visual component internals.
- Do not mix file-system paths with browser asset URLs.
- Do not use three animation libraries for the same effect.
- Do not copy another website's markup, assets, branding, or exact composition.
