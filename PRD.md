# PRD - Reusable Creative Portfolio Template

## 1. Product summary

This product is a reusable creative portfolio website template with a user-friendly data generator.

The system separates content from presentation:

```text
PortfolioData JSON
       |
       v
Reusable React template
       |
       +-- DOM sections
       +-- Motion interactions
       +-- GSAP scenes
       +-- optional 3D / WebGL
       |
       v
Final portfolio website
```

The main portfolio website is built with React + TypeScript + Vite + React Compiler.

A dedicated `/buat-template` route provides a form for non-technical users. The form collects portfolio information and produces structured portfolio data plus portable web asset paths.

The team will duplicate the project manually when creating another portfolio instance. Automatic project cloning is out of scope.

## 2. Problem

A conventional static portfolio requires code changes whenever the owner changes their name, photo, education, experience, certificates, skills, or social links.

The intended workflow should allow a non-technical user to enter content once and have the same creative portfolio template render the new content without manually editing React components.

The current source form specification is based on a portfolio intake form containing:

- profile photo
- name
- WhatsApp number
- email
- date of birth
- about me
- personal photo gallery
- education
- professional experience
- skills
- languages
- certificates
- Instagram
- LinkedIn
- TikTok
- Facebook

The source also states a warning that sensitive data such as NIK, bank account numbers, PIN, passwords, and OTP must not be submitted.

## 3. Goals

### Primary goals

1. Build one high-quality creative portfolio template.
2. Separate portfolio content from presentation.
3. Create a typed JSON schema for portfolio data.
4. Build a `/buat-template` form for non-technical users.
5. Support repeatable sections with add/remove controls.
6. Support image uploads and portable asset paths.
7. Provide a preview before final export.
8. Use modern motion and optional 3D without sacrificing usability.
9. Keep the project easy for the team to duplicate manually.

### Secondary goals

- establish a reusable animation system
- establish a consistent design token system
- support reduced-motion behavior
- keep the renderer robust when some sections are empty

## 4. Non-goals

The first version will not:

- clone or provision repositories automatically
- provide a multi-tenant SaaS backend
- require authentication
- store user data in a cloud database
- provide an online CMS
- generate arbitrary new website layouts from AI
- guarantee automatic deployment
- reproduce another website pixel-for-pixel

## 5. Target users

### Primary user

A non-technical portfolio owner who can fill out a guided form and upload images but should not need to understand JSON, React, Git, or file paths.

### Secondary user

The internal project team that prepares a portfolio instance, adjusts the template, and manually duplicates the project for another customer.

## 6. User journeys

### Journey A - portfolio owner

```text
Open /buat-template
    |
    v
Read short instructions
    |
    v
Fill personal information
    |
    v
Upload profile and gallery images
    |
    v
Add education items
    |
    v
Add experience items
    |
    v
Add skill groups
    |
    v
Add languages
    |
    v
Add certificates
    |
    v
Add social links
    |
    v
Review preview
    |
    v
Generate/export structured data and asset references
```

### Journey B - internal team

```text
Duplicate project manually
    |
    v
Place generated assets into the expected public asset structure
    |
    v
Place generated JSON in the configured data location
    |
    v
Verify local rendering
    |
    v
Build and deploy
```

## 7. Functional requirements

### FR-01 Portfolio renderer

The home portfolio route must render from `PortfolioData`.

Content must not be hardcoded into section components.

### FR-02 Personal information

The system must support:

- full name
- WhatsApp number
- email
- date of birth
- profile image

Required fields follow the intake specification unless intentionally changed by product design.

### FR-03 About

The user can enter a personal introduction as rich plain text.

The renderer may present the text with typographic treatment but must not require HTML from the user.

### FR-04 Gallery

The user can upload multiple personal images.

Requirements:

- preview selected images
- remove individual images
- preserve upload order
- reject unsupported files
- enforce the specified upload size limit

### FR-05 Education

Education must be repeatable.

The user can:

- add an education item
- edit an education item
- remove an education item
- preserve item order

Suggested fields:

- period
- institution
- optional description

### FR-06 Professional experience

Experience must be repeatable.

The user can:

- add an experience item
- edit an experience item
- remove an experience item
- add multiple description bullets inside an experience item

Suggested fields:

- company
- role
- period
- description bullets

### FR-07 Skills

Skills must be repeatable and grouped.

The user can add multiple skill categories such as:

```text
Frontend
  React
  Next.js
  Tailwind CSS

Design
  Figma
  Canva
```

### FR-08 Languages

The user can add multiple languages.

The first release may support an optional proficiency level.

### FR-09 Certificates

Certificates must be repeatable.

Each certificate can contain:

- title
- issuer
- year
- certificate image

### FR-10 Social links

Support:

- Instagram
- LinkedIn
- TikTok
- Facebook

The current intake specification allows `-` when a link is not available. The generator may normalize that representation internally while preserving the intended empty-state behavior.

### FR-11 Preview

The generator must provide a preview before final output.

The preferred implementation is to reuse the production renderer with live form data rather than creating a separate preview-only page.

### FR-12 Output

The generator must produce structured portfolio data that conforms to the canonical schema.

The output must not include raw browser `File` objects.

Asset references must be portable browser paths.

### FR-13 Validation

The form must validate required fields and image constraints before export.

### FR-14 Safety notice

The generator must prominently display a warning not to submit:

- NIK
- bank account numbers
- PIN
- passwords
- OTP
- other unnecessary sensitive credentials

## 8. Data model

The baseline model is:

```json
{
  "personal": {
    "name": "",
    "whatsapp": "",
    "email": "",
    "birthDate": "",
    "profileImage": ""
  },
  "about": "",
  "gallery": [],
  "education": [],
  "experience": [],
  "skills": [],
  "languages": [],
  "certificates": [],
  "socials": {
    "instagram": "",
    "linkedin": "",
    "tiktok": "",
    "facebook": ""
  }
}
```

This is the canonical logical shape, not a promise that the example values remain blank in production.

## 9. Asset model

Preferred project structure:

```text
public/
  assets/
    profile/
    gallery/
    certificates/
```

Examples:

```text
/assets/profile/profile.jpg
/assets/gallery/photo-01.jpg
/assets/gallery/photo-02.jpg
/assets/certificates/certificate-01.jpg
```

The JSON stores the browser-facing path, not a local disk path.

## 10. Visual direction

The visual system is modern, premium, cyber-editorial, and immersive, referencing `referensi-template.html` (K3 Studios dark experimental theme).

The visual foundation is deep void black (`#0a0a0a`) paired with electric ember orange (`#ED5724`), warm bone off-white (`#f0ece4`), translucent structural borders, and monospaced typography (`Space Mono` and `JetBrains Mono`).

Key visual devices:
- Noise overlay texture (subtle SVG turbulence grain)
- Crosshair cursor and magnetic interactive elements
- Hero pulse grid lines (vertical tracks with traveling light pulses)
- Horizontal laser scanline effect
- Ambient floating particle dots
- Mouse-following radial breathing glow orb
- Rotating geometric badges (spinning 8-point star and compass crosshair)
- Text scramble interactions (`*&@#%$-_:/;!?+=<>`)
- Kinetic typography with split-character reveals
- Image clip-path mask reveals and parallax zoom
- 3-Panel curtain page transition overlay

### Theme tokens

```text
Background   #0a0a0a   (Deep void obsidian)
Foreground   #ED5724   (Electric ember orange)
Foreground-Dim rgba(237, 87, 36, 0.5)
Foreground-Faint rgba(237, 87, 36, 0.08)
Text         #f0ece4   (Warm bone off-white)
Text-Dim     rgba(240, 236, 228, 0.45)
Border       rgba(240, 236, 228, 0.08)
Mono Font    'Space Mono', 'Courier New', monospace
Sans Font    'JetBrains Mono', 'Space Mono', monospace
```

Recommended usage:

```text
Background (--bg)
  -> main dark surface, sections, cards, modals

Foreground (--fg)
  -> primary brand accent, active states, pulse lights, highlight buttons

Text (--text) & Text-Dim (--text-dim)
  -> primary readable text and secondary editorial captions

Border (--border)
  -> subtle technical container borders, dividers, card outlines
```

## 11. Animation direction

The website should feel alive but controlled.

### Hero

Possible effects:

- staged typography reveal
- profile image depth/parallax
- pointer-responsive decorative geometry
- optional 3D object

### About

Possible effects:

- scroll reveal
- image depth
- text masking or staggered typography

### Education

Possible effects:

- timeline progression
- staggered entries
- subtle card depth

### Experience

Possible effects:

- pinned scroll narrative
- horizontal transition on desktop when justified
- synchronized text and image movement

### Skills

Possible effects:

- hover or pointer-reactive clusters
- controlled text movement
- animated indicators

### Certificates

Possible effects:

- stacked image depth
- hover tilt
- gallery transitions

### Contact / social

Possible effects:

- strong final transition
- magnetic or spring-based interactions only when accessible

The exact animation composition is a design decision, but the system must avoid motion overload.

## 12. Technology requirements

Base stack:

- React
- TypeScript
- Vite
- React Compiler

Recommended supporting libraries:

- Tailwind CSS
- GSAP
- Motion for React
- Three.js
- React Three Fiber
- Drei when needed
- Lenis when needed
- Lucide React

The current React Compiler documentation describes it as a build-time optimization system that can reduce the need for manual memoization such as `useMemo`, `useCallback`, and `React.memo`. turn581401search5turn581401search8

Motion for React supports declarative component animation, gestures, scroll-triggered and scroll-linked animation, layout animation, SVG animation, and exit transitions. The current package/API is `motion` with imports from `motion/react`. turn581401search0turn581401search2turn581401search3

GSAP is framework agnostic and provides React-relevant cleanup patterns through `gsap.context()` and the official React integration. turn631620search3turn631620search0

Vite officially supports a React TypeScript template and treats `index.html` as the entry point of the application. turn631620search1

Three.js provides the low-level 3D renderer and APIs, while React Three Fiber should be used when the scene should be composed in React. The Three.js documentation exposes core scene, camera, geometry, material, animation, loader, and renderer APIs. turn965479view2

## 13. Suggested implementation structure

```text
src/
  components/
    layout/
    ui/
    sections/
  data/
    portfolio.ts
  generator/
    components/
    hooks/
    lib/
  animations/
    gsap/
    motion/
  three/
    scenes/
    components/
  types/
    portfolio.ts
  lib/
  styles/
    theme.css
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

## 14. Milestones

### M1 - Foundation

Deliver:

- Vite React TypeScript project
- React Compiler enabled
- theme tokens
- base typography
- canonical `PortfolioData` type
- sample JSON data
- base layout

Acceptance:

- app builds
- sample data renders
- no hardcoded customer-specific content in components

### M2 - Core portfolio

Deliver:

- hero
- about
- education
- experience
- skills
- languages
- certificates
- social/contact

Acceptance:

- every section renders from `PortfolioData`
- empty arrays do not crash the page

### M3 - Motion system

Deliver:

- Motion for React primitives
- GSAP utilities
- hero timeline
- scroll reveal
- parallax treatment

Acceptance:

- animations are scoped
- no orphaned ScrollTriggers
- reduced-motion behavior works

### M4 - 3D system

Deliver:

- optional R3F hero scene
- fallback when disabled/unavailable

Acceptance:

- core content remains available without WebGL
- mobile behavior is controlled

### M5 - Generator

Deliver:

- `/buat-template`
- personal information form
- gallery uploader
- repeatable education
- repeatable experience
- repeatable skill groups
- repeatable languages
- repeatable certificates
- socials
- validation

Acceptance:

- non-technical user can complete the form without seeing JSON
- repeatable sections support add/remove
- validation prevents invalid exports

### M6 - Live preview and export

Deliver:

- live renderer preview
- normalized `PortfolioData`
- asset path mapping
- final export workflow

Acceptance:

- preview matches renderer behavior
- exported data conforms to the schema
- no local OS paths are written to JSON

## 15. Success criteria

The project is successful when:

1. A developer can replace the portfolio data without rewriting presentation components.
2. A non-technical user can fill the generator without touching JSON.
3. Education, experience, skills, languages, gallery, and certificates can have multiple entries.
4. Images are referenced through portable browser paths.
5. The portfolio remains visually strong on desktop and mobile.
6. Animation enhances the experience instead of obstructing content.
7. The page remains usable with reduced motion.
8. Optional 3D does not become a single point of failure.
9. The internal team can manually duplicate the repository for a new portfolio instance.

## 16. Quality gates

Before a feature is accepted:

```text
[ ] TypeScript passes
[ ] Production build passes
[ ] No customer-specific content is hardcoded
[ ] Schema and UI mapping agree
[ ] Repeatable data is represented as arrays
[ ] Asset references are portable web paths
[ ] Keyboard interaction works
[ ] Reduced motion is respected
[ ] Mobile layout works
[ ] Heavy animation is tested on lower-power devices
[ ] No unnecessary dependency was introduced
```

## 17. Open decisions for implementation

These are intentionally implementation decisions, not blockers for the PRD:

- whether generator state uses plain React state or a dedicated form library
- whether export is JSON only or JSON plus a packaged asset directory
- whether the project serves the JSON from `src/data` or `public/data`
- exact section ordering for the first creative concept
- exact 3D hero concept
- exact typography pairing
- whether Lenis is needed after real scroll testing

The first implementation should optimize for a clean, understandable architecture rather than maximum feature count.
