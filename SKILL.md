# SKILL.md

## Purpose

This skill defines how an implementation agent should build and maintain a reusable creative portfolio template and its `/buat-template` generator.

The target is a production-quality React + TypeScript portfolio system with structured data, dynamic form sections, strong visual direction, controlled animation, optional 3D, and maintainable code, the content web using indonesia language only.

## Working principles

1. Data first.
2. Type safety before styling complexity.
3. Composition before decoration.
4. Motion supports hierarchy and storytelling.
5. 3D is optional and purposeful.
6. Accessibility and performance are part of the design, not post-processing.

## Canonical data model

A practical baseline schema is:

```ts
export interface PortfolioData {
  personal: PersonalInfo;
  about: string;
  gallery: GalleryItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  certificates: CertificateItem[];
  socials: SocialLinks;
}
```

Do not treat this as immutable if product requirements evolve. When the schema changes, update all producers and consumers together.

### Personal information

```ts
interface PersonalInfo {
  name: string;
  whatsapp: string;
  email: string;
  birthDate: string;
  profileImage: string;
}
```

### Gallery

```ts
interface GalleryItem {
  src: string;
  alt: string;
}
```

### Education

```ts
interface EducationItem {
  period: string;
  institution: string;
  description?: string;
}
```

### Experience

```ts
interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
}
```

### Skills

```ts
interface SkillGroup {
  name: string;
  items: string[];
}
```

### Languages

```ts
interface LanguageItem {
  name: string;
  level?: string;
}
```

### Certificates

```ts
interface CertificateItem {
  title: string;
  issuer?: string;
  year?: string;
  image: string;
}
```

### Socials

```ts
interface SocialLinks {
  instagram?: string;
  linkedin?: string;
  tiktok?: string;
  facebook?: string;
}
```

## Form behavior

The form must expose user-friendly controls for repeatable data.

Repeatable sections:

```text
Education
  [item]
  [item]
  [+ Add education]

Experience
  [item]
  [+ Add experience]

Skills
  [group]
  [+ Add skill group]

Languages
  [item]
  [+ Add language]

Certificates
  [item + image]
  [+ Add certificate]

Gallery
  [multiple image upload]
```

Every repeatable item should have a remove action.

Do not force users to provide artificial placeholder entries. Empty arrays are valid when a section is optional.

## Form state strategy

Use a single typed state model or a form library only if its complexity is justified.

Keep the form state independent from animation state.

The generator should have a mapping boundary:

```text
Form state
   -> normalize
   -> validate
   -> PortfolioData
   -> serialize
```

Do not let raw `File` objects become part of the exported JSON.

## Asset handling

Browser file input produces `File` objects. Those are temporary browser values, not portable paths.

The generator should therefore have a clear asset pipeline.

For a local/manual workflow, the expected process is:

```text
File input
   -> preview URL
   -> user confirms
   -> asset copied into the project's public asset folder
   -> generated web path stored in JSON
```

The final JSON contains only portable web paths.

Never serialize:

- `C:\...`
- `file:///...`
- OS-specific absolute paths
- secrets
- raw binary data unless a separate export format explicitly requires it

## Validation

Required fields from the current source form should be required in the generator where they remain product requirements.

Validate at minimum:

- name is non-empty
- email shape is valid
- WhatsApp value is non-empty
- birth date is valid when supplied
- required image exists
- supported image type
- image size limit
- social URLs are valid or explicitly allowed to be `-`

The supplied source form requests JPEG images and lists a 10 MB limit per upload. Treat that as the current content specification unless product requirements are changed.

Do not accept secrets or sensitive credentials. The source form explicitly warns against NIK, bank account numbers, PINs, passwords, and OTPs.

## Renderer rules

The renderer should read only typed `PortfolioData`.

Example:

```tsx
function PortfolioPage({ data }: { data: PortfolioData }) {
  return (
    <>
      <Hero personal={data.personal} />
      <About text={data.about} image={data.gallery[0]} />
      <Education items={data.education} />
      <Experience items={data.experience} />
      <Skills groups={data.skills} />
      <Languages items={data.languages} />
      <Certificates items={data.certificates} />
      <SocialLinks links={data.socials} />
    </>
  );
}
```

Do not make section components know how the form stores state.

## Visual system

Use the supplied reference as a direction for a bold editorial visual language. The source uses off-white surfaces and black text with strong green, lime, orange, pink, and purple accents. The logo mark uses a vivid lime accent and some illustrated elements use green, orange, and black combinations. The exact source should not be reproduced as a clone.

Recommended theme tokens:

```css
:root {
  --color-ink: #1C1117;
  --color-paper: #F4F4F4;
  --color-sand: #E9E4DA;
  --color-green: #00966E;
  --color-lime: #D7DD44;
  --color-orange: #F09341;
  --color-coral: #FF7E58;
  --color-pink: #DB5899;
  --color-lavender: #6E53A7;
  --color-mist: #E2EEEF;
  --color-gray: #5C5B5B;
}
```

Use neutral surfaces as the structural base and saturated accents selectively.

Do not make every section use a different accent. Establish a visual rhythm.

## Typography

Typography should feel editorial and contemporary.

Use one primary family and at most one supporting display family unless the design clearly benefits from another system.

Prefer variable fonts when they improve expressive typography without excessive asset weight.

Typography should define hierarchy before decorative effects are introduced.

## Animation system

Every animation should answer at least one of these questions:

- Does it establish hierarchy?
- Does it communicate spatial depth?
- Does it provide meaningful feedback?
- Does it make navigation or discovery clearer?

### Motion for React

Preferred for:

- section entry
- hover and press interaction
- layout changes
- smaller component transitions
- local UI state transitions

Official import:

```ts
import { motion } from "motion/react";
```

Motion supports enter animations, gestures, scroll-triggered behavior, scroll-linked values, layout animation, SVG animation, and exit transitions.

### GSAP

Preferred for:

- ScrollTrigger scenes
- long timelines
- synchronized hero choreography
- advanced parallax
- complex sequencing

When using GSAP in a React component, scope and clean up animation resources. Do not create global ScrollTriggers from a component without a cleanup path.

### Three.js / React Three Fiber

Preferred for:

- 3D hero object
- interactive decorative geometry
- spatial image or typography treatment
- controlled WebGL scenes

Avoid placing critical content only inside WebGL.

### Lenis

Use only when smooth scrolling materially improves the design.

Do not add smooth scrolling merely because the reference site uses it.

## Animation architecture

Recommended directory:

```text
src/animations/
  gsap/
    useHeroTimeline.ts
    useScrollParallax.ts
  motion/
    variants.ts
    transitions.ts
```

Reusable GSAP patterns should expose hooks or functions rather than being copied into every section.

Keep animation selectors scoped to a component root when possible.

## 3D architecture

Recommended directory:

```text
src/three/
  scenes/
    PortfolioHeroScene.tsx
  materials/
  components/
```

Keep scene configuration in typed constants.

Prefer low-poly or simple geometry when the visual result is sufficient.

Avoid large texture maps and unnecessary post-processing.

Provide a fallback for:

- reduced motion
- small screens when necessary
- WebGL failure
- low-power devices when detected or when a manual reduced-effects mode is enabled

## Section design guidance

A possible portfolio narrative is:

```text
Hero
  -> identity and first impression

About
  -> personality and story

Education
  -> foundation

Experience
  -> professional evidence

Skills
  -> capabilities

Languages
  -> communication range

Certificates
  -> proof and credibility

Socials / Contact
  -> conversion and next action
```

This order may change when the visual concept has a stronger narrative.

## Creative constraints

The design should be professional and creative rather than visually noisy.

Good examples:

- oversized type with strong grid alignment
- layered cards
- offset image compositions
- controlled rotation
- tactile borders
- editorial numbering
- parallax depth
- scroll-linked reveals
- restrained 3D objects
- interactive galleries

Bad examples:

- constant motion everywhere
- multiple cursor effects fighting each other
- 3D backgrounds behind every text block
- long loading animations before content appears
- unreadable text caused by effects
- random gradients without a system

## Generator UX

The generator should feel like a small product, not a raw admin panel.

Recommended structure:

```text
Header
  -> explanation + save/export actions

Step 1
  Personal

Step 2
  About and photos

Step 3
  Education

Step 4
  Experience

Step 5
  Skills and languages

Step 6
  Certificates and socials

Step 7
  Review and export
```

A single-page progressive form is also valid when the total form length remains manageable.

The preview should use the same renderer components as the final portfolio whenever practical. Avoid maintaining a completely separate preview implementation.

## Error handling

Errors should be attached to the field or section that needs attention.

Never silently discard user input.

When an uploaded file fails validation, explain:

- which file failed
- why it failed
- what format or size is accepted

## Testing expectations

At minimum, verify:

- empty optional arrays render safely
- multiple repeatable items render in the correct order
- add/remove actions preserve unrelated entries
- malformed social URLs do not break rendering
- missing optional certificate metadata does not break the card
- image preview and generated paths remain distinct concepts
- build succeeds with TypeScript checks
- reduced-motion mode disables non-essential motion
- WebGL failure does not remove core portfolio content

## Documentation discipline

When adding a dependency, explain its responsibility in code or project documentation.

When a pattern is non-obvious, document the constraint, not the implementation trivia.

Do not add comments that merely restate what the code obviously does.

## Source references

The supplied visual reference includes the following notable design tokens and patterns:

- off-white base surfaces
- black structural elements
- green and lime focal accents
- orange, pink, and purple secondary accents
- geometric illustrated objects
- a variable Roboto Flex font setup

The source file declares Roboto Flex and uses color values including `#F4F4F4`, `#E9E4DA`, `#00966E`, `#D7DD44`, `#F09341`, `#FF7E58`, `#DB5899`, and `#6E53A7`.

Use these as a palette reference only.

## Current documentation references

- Vite guide: https://vite.dev/guide/
- React Compiler: https://react.dev/learn/react-compiler
- React Compiler installation: https://react.dev/learn/react-compiler/installation
- GSAP installation: https://gsap.com/docs/v3/Installation/
- GSAP context: https://gsap.com/docs/v3/GSAP/gsap.context/
- Motion for React: https://motion.dev/docs/react
- Motion installation: https://motion.dev/docs/react-installation
- Three.js docs: https://threejs.org/docs/
- React Three Fiber docs: https://r3f.docs.pmnd.rs/
