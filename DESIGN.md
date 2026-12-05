# Design: Civil Engineering Company Website

The locked visual system for this repository. Every agent reads this file before building or changing UI, and every page shares it. Change it on purpose and record why; the file is the rule.

Status: **v0.1, proposed.** The direction below is a reasoned proposal made before the company's brand assets arrived. When the logo, brand colours or company name are supplied, the Brand section is updated first and every token that conflicts with them changes. Brand truth beats this proposal.

## System

- Genre: editorial (architectural monograph, not newspaper)
- Theme: custom. Vibe: "surveyed ground, cast concrete, measured light"
- Signature: the **title block**: the fact sheet of an engineering drawing (client, location, year, scope, status) used as the structured data panel of every project. It is real information from Sanity, never decoration.
- Character: calm, exact, confident, quiet. The photography is loud; the interface is not.
- Stack: Next.js (App Router), TypeScript, Tailwind CSS (v4, tokens in `@theme`), Sanity, Motion, Lucide, Embla Carousel. No other UI dependency without approval.

## Why this direction

A civil engineering company sells three things: competence with large physical work, reliability over years, and evidence. The site's job is to let a client, partner or candidate see the work and trust the firm. So:

- **Evidence leads.** Built projects, shown in large, honest photographs with verifiable facts, carry the page. Claims without evidence are cut.
- **The vocabulary comes from the discipline.** Drawing sheets, title blocks, section cuts, survey grids, concrete, steel, and road signage lettering. Not from SaaS landing pages.
- **Restraint reads as competence.** Engineering firms that look busy look unsure. Few colours, one type family, generous space, one memorable device.

Rejected directions, and why:

- *Navy plus hi-vis yellow or safety orange.* The category default: every contractor and template uses it. Reads as site signage, not as a premium firm.
- *Slate grey plus orange accent with a geometric grotesk.* What UI generators produce for "construction" (verified: UI/UX Pro Max returned exactly this for our brief). Indistinguishable.
- *Warm cream, high-contrast serif, terracotta accent.* The most common AI-generated "premium" look. It also suggests hospitality or lifestyle, not infrastructure.
- *Near-black with a neon accent.* Tech-startup register; wrong audience.
- *Dense broadsheet with hairline rules everywhere.* Newspaper register; our content is photographic, not textual.

## Color

Material-derived: limestone and cast concrete for surfaces, graphite (drawing pencil) for ink, basalt for the rare dark section, and **epoxy-coated rebar green**, the green of reinforcement steel on a real site, as the single signal colour. It is specific to the discipline, uncommon in the category, and calm enough for a corporate audience.

| Token | Hex | Role |
| --- | --- | --- |
| `paper` | `#F1F1EE` | Default page background (limestone, near-neutral) |
| `paper-2` | `#E2E1DC` | Secondary surface: title blocks, form fields, quiet bands (concrete) |
| `basalt` | `#202427` | Dark sections: footer, full-bleed photo captions |
| `ink` | `#1C1F22` | Primary text and headings (graphite) |
| `ink-2` | `#3D444A` | Secondary text |
| `muted` | `#586066` | Captions, metadata. Meets 4.5:1 on `paper` and `paper-2` |
| `rule` | `#C4C3BD` | Decorative dividers only (not for control borders) |
| `border-strong` | `#80878C` | Input and control borders (meets 3:1 non-text contrast) |
| `accent` | `#2B6449` | Links, primary button, focus ring, active filter (rebar green) |
| `accent-hover` | `#21523B` | Hover and pressed state of `accent` |
| `on-basalt` | `#E9E9E5` | Text on `basalt` |
| `on-basalt-muted` | `#A3AAAE` | Secondary text on `basalt` |
| `accent-on-dark` | `#7FB89A` | Links and focus on `basalt` |

Rules:

- **The accent is a signal, not a decoration.** It marks what can be acted on and where you are. Never use it for large fills, backgrounds, headline words or illustrations. Target: under 5% of any screen.
- **No gradients**, no tinted glass, no colour overlays on photographs. A photograph that needs a text scrim gets a plain `basalt` scrim at measured opacity (≥4.5:1 for the text over the lightest area), or the text moves off the image.
- **Every colour goes through a token.** No hex literals or arbitrary colour utilities (`bg-[#…]`) in components.
- **Light mode only for v1.** The photography is art-directed for light surroundings. A dark mode needs its own design pass and is out of scope.

## Typography

One superfamily, **Sofia Sans** (Lettersoup, SIL Open Font License, Google Fonts, variable weight), in two widths:

- **Display: Sofia Sans Condensed**, weights 500–650. Headlines, project names, the title block's values, large real figures. The condensed width is road-signage and drawing-sheet lettering: dense, legible at distance, structural. It lets long Turkish project names ("Kuzey Marmara Otoyolu Bağlantı Viyadüğü") set large without breaking awkwardly.
- **Text: Sofia Sans**, weights 400 and 600. Body, navigation, labels, captions, forms, tables.

Why: one skeleton across widths reads as a system, like a drawing standard; the width change alone carries hierarchy, so no second family is needed. Both cuts cover Latin Extended (Turkish ğ, ş, ı, İ, ç, ö, ü) plus Greek and Cyrillic for international work. Banned defaults (Inter, Roboto, Montserrat, Poppins, DM Sans and others) and the saturated "premium" faces (Playfair, Fraunces, Instrument Serif, Space Grotesk) are deliberately avoided.

Loading: `next/font/google` (self-hosted at build, no runtime CDN, no layout shift). Subsets `latin` and `latin-ext`. Variable files only. `font-synthesis: none`.

Type scale (fluid, rem-based; tokens `--text-*`):

| Token | Size | Line height | Face, weight | Use |
| --- | --- | --- | --- | --- |
| `display` | `clamp(3.5rem, 2rem + 7vw, 9rem)` | 0.92 | Condensed 600 | One per page at most: hero project name |
| `h1` | `clamp(2.75rem, 1.8rem + 4vw, 5.5rem)` | 0.98 | Condensed 600 | Page title |
| `h2` | `clamp(2rem, 1.5rem + 2vw, 3.25rem)` | 1.05 | Condensed 600 | Section heading |
| `h3` | `clamp(1.5rem, 1.3rem + 0.8vw, 2rem)` | 1.15 | Condensed 550 | Sub-section, project name in index |
| `lead` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)` | 1.45 | Text 400 | Intro paragraph |
| `body` | `1.0625rem` (17px) | 1.6 | Text 400 | Running text |
| `small` | `0.9375rem` (15px) | 1.5 | Text 400 | Metadata, nav, table cells |
| `caption` | `0.875rem` (14px) | 1.45 | Text 400 | Photo captions and credits |

Rules:

- Headings are one weight and one colour. **Never** an italic, bold or coloured word inside a heading.
- **Never uppercase with tracking** for labels, nav, tags or captions. Labels are the text face, sentence case, a step smaller. (This also avoids the Turkish `i`/`İ` uppercase trap.)
- **No eyebrows** (small labels above headings). If a section needs context, the heading carries it.
- Display tracking `-0.01em`; text tracking `0`. Measure: 60–72 characters for body text, max `68ch`.
- Figures: `font-variant-numeric: lining-nums tabular-nums` in tables and title blocks.
- `hyphens: auto` with the correct `lang` attribute; `overflow-wrap: break-word` and `min-width: 0` on display headings.
- No monospace face anywhere. Measurements are set in the text face with proper units (`420 m`, `1,2 km`, `38.000 m²`), using locale-correct separators.

## Spacing & layout

- **Base unit 4px.** Use Tailwind's spacing scale; no arbitrary pixel values.
- **Section rhythm:** `--space-section: clamp(5rem, 3rem + 8vw, 10rem)` between major sections. Whitespace is intentional: it separates ideas, not decorates them.
- **Grid:** 12 columns from `lg` (1024px), 8 at `md`, 4 below. Gutter `clamp(1rem, 2vw, 2rem)`. Page margin `clamp(1.25rem, 5vw, 5rem)`.
- **Container:** content capped at `90rem` (1440px) and centred. At 1920px the margins grow; the measure and the grid do not. Full-bleed photographs may span the viewport via layout (never `100vw`; `overflow-x: clip` on `html` and `body`).
- **Alignment:** left-aligned by default. Centred text only for a single short statement, never for body copy. Never more centred heading groups than left-aligned ones on a page.

Allowed compositions (reuse these before inventing new ones):

1. **Photographic hero.** One full-bleed photograph of a flagship project, the project name in `display`, the title block anchored bottom-left on desktop. On mobile the photograph comes first and the text follows below it, never over it.
2. **Offset columns.** Heading on columns 1–4, text on columns 6–11. The asymmetric default for narrative sections.
3. **Title block.** A structured panel on `paper-2`: label and value pairs (client, location, year, scope, status, plus contract value or length when real) in a two-column definition list. Rules between rows are permitted here because they encode table structure.
4. **Project index.** An asymmetric grid with mixed aspect ratios (4:5 next to 3:2, with occasional 16:9 spans), not identical cards. Each item is photograph, name (`h3`), and one line of sector and location. A list view (table: name, sector, location, year) is the alternative for scanning.
5. **Section cut.** A photograph cropped hard to one side (columns 1–7) with text in the remaining columns, alternating sides only where the content warrants it, not mechanically.
6. **Gallery.** Embla carousel or a two-up grid for project photographs, captions below each image.

Forbidden compositions and why:

- **Icon-in-a-circle feature triplets** ("Quality / Safety / Innovation"). Generic and empty. Services are described with real projects, not icons.
- **Stat bands and animated count-ups.** Only allowed when every number is real, sourced from Sanity, and meaningful (e.g. completed kilometres of highway). Never invented, never animated.
- **Logo walls and testimonial carousels** unless the company supplies the logos and named quotes with permission.
- **Closing CTA bands** with slogans ("Let's build the future together"). The contact path lives in the header, the footer and the end of a project page.
- **Cards inside cards**, a uniform card grid with identical shadows, and one radius on everything.
- **Numbered markers (01 / 02 / 03)** unless the content is a real sequence (a construction phase timeline is; a list of services is not).

## Surfaces

- **Radius:** `0` for photographs, sections and the title block (architectural edges). `2px` (`--radius-control`) for buttons, inputs and filter chips. One radius per nesting level.
- **Shadow:** none on page content. One overlay shadow token (`--shadow-overlay`) for the mobile menu, dialogs and dropdowns only.
- **Borders:** `rule` for decorative dividers; `border-strong` for controls. No border used where whitespace separates well enough.
- **Texture:** none. No noise, grain, blueprint grids or concrete textures as backgrounds; the photographs provide material.

## Imagery

Photography is the primary content. Its quality determines the site's quality.

- **Real projects only.** No stock photos of handshakes, hard hats, blueprints, or people pointing at drawings. If a project photo is missing, the slot shows a neutral `paper-2` placeholder with the project name, never a stock substitute.
- **Architectural discipline:** level horizons, perspective-corrected verticals, natural light, no heavy HDR, no drone fisheye distortion. Prefer images that show scale (a person, a vehicle, the landscape) and the structure's relationship to its site.
- **Aspect ratios:** `16:9` and `21:9` for heroes and panoramic infrastructure, `3:2` for landscape, `4:5` for portrait. Never stretch; crop with the Sanity hotspot.
- **Every image carries:** alt text (required in the Sanity schema, describing what is shown, not "image of"), an optional caption, and a photographer credit when the licence requires it.
- **Delivery:** `next/image` with accurate `sizes`, AVIF and WebP via the Sanity image pipeline, blurred LQIP from Sanity metadata as the placeholder, explicit dimensions (no layout shift). Only the hero image is `priority`.
- **Treatment:** no filters, duotones or colour overlays. Consistent colour grading is a photography brief, not a CSS effect.

## Motion

Library: **Motion** (`motion/react`). Character: calm and exact. Motion confirms actions and reveals one thing on load; it never decorates scrolling.

- **One orchestrated moment per page at most.** On the homepage: the hero photograph reveals with a single clip-path wipe while the title fades in (≤ 700ms total). Content is visible without JavaScript.
- **No scroll-triggered fade-and-slide on every section.** No parallax. No marquees. No cursor followers.
- **UI feedback only:** hover and press states (150ms), menu and dialog open (250ms enter, 180ms exit), filter changes (crossfade 200ms).
- **Animate only `transform`, `opacity`, and `clip-path`.** Never `width`, `height`, `top`, `left`, or `transition: all`.
- **Easing:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for entering; `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for moving on screen. Never `ease-in` for an entrance.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, every animation completes instantly (use `useReducedMotion` and the `motion-reduce:` variant). The page must read identically, just without movement.
- **Carousels (Embla):** no autoplay. Drag, swipe and previous/next buttons. With reduced motion, slide changes jump instead of animating.

## Interaction

- **Focus:** every interactive element has a visible `:focus-visible` state: a 2px `accent` outline with 3px offset (on `basalt`, use `accent-on-dark`). It appears instantly, without transition.
- **Targets:** at least 44×44px for primary touch targets, never under 24×24px.
- **Header:** sticky, solid `paper` background (no blur or glass), compact. Primary nav: Projects, Services, Company, Careers, Contact. The mobile menu is a full-screen sheet with focus trap and Escape to close.
- **Links:** underlined in running text (offset underline, `accent`). Navigation links are not underlined but show the active page.
- **Buttons:** one primary style (solid `accent`, `paper` text, `radius-control`, 48px tall) and one secondary style (`border-strong` outline). No arrows glued to button or link text; if a direction is needed, use a Lucide icon with an accessible label.
- **Icons:** Lucide, 1.5px stroke, sized to the text they accompany, for functional UI only (menu, close, carousel controls, download, external link). Never decorative feature icons. Never emoji.
- **Forms:** visible labels above fields, errors in text (not colour alone), a real submit destination before shipping.

## Copy

- **Plain and specific.** Name the project, the place, the scope, the year. "Six-span post-tensioned viaduct, 420 m, completed 2023" beats "innovative infrastructure solutions".
- **Banned phrases:** world-class, cutting-edge, innovative solutions, building the future, excellence, passion, synergy, one-stop, leading (unless independently verifiable).
- **Never invent facts.** No made-up numbers, clients, awards, certifications, quotes or logos. If a fact is not in Sanity, it is not on the page.
- **Sentence case** everywhere, including buttons and navigation. Buttons name the action ("View project", "Send message").
- **Language:** design for Turkish and English. Allow 30% text expansion. No meta strings joined with middle dots; use the title block or separate lines.

## Accessibility (non-negotiable)

WCAG 2.2 AA. Semantic landmarks, one `h1` per page, logical heading order, skip link, `lang` set per locale, keyboard-operable everything, contrast verified against the tokens above, no information carried by colour alone, reduced motion respected, captions or transcripts for any video.

## Components (planned inventory; reuse before creating)

`Container`, `Section`, `Grid`, `Heading`, `Prose` (Portable Text), `SanityImage`, `Button`, `TextLink`, `SiteHeader`, `MobileMenu`, `SiteFooter`, `ProjectTitleBlock`, `ProjectIndexGrid`, `ProjectListTable`, `ProjectFilter`, `Gallery` (Embla), `ContactForm`. Update this list as components land in `src/components`.

## Exports

Tokens live in the Tailwind v4 `@theme` block of the global stylesheet (planned: `src/app/globals.css`). Starting block:

```css
@theme {
  --color-paper: #F1F1EE;
  --color-paper-2: #E2E1DC;
  --color-basalt: #202427;
  --color-ink: #1C1F22;
  --color-ink-2: #3D444A;
  --color-muted: #586066;
  --color-rule: #C4C3BD;
  --color-border-strong: #80878C;
  --color-accent: #2B6449;
  --color-accent-hover: #21523B;
  --color-on-basalt: #E9E9E5;
  --color-on-basalt-muted: #A3AAAE;
  --color-accent-on-dark: #7FB89A;

  --font-display: var(--font-sofia-sans-condensed), "Arial Narrow", sans-serif;
  --font-sans: var(--font-sofia-sans), ui-sans-serif, sans-serif;

  --radius-control: 2px;
  --shadow-overlay: 0 12px 32px -8px rgb(28 31 34 / 0.18);

  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}
```

## Variants

None yet. A page that genuinely needs something different amends this section with the variant and the reason, instead of overriding tokens locally.
