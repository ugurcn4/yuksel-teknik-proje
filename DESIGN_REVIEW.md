# Design Review

How UI work in this repository is reviewed against `DESIGN.md`. Run it before calling any page or component done.

## Rules

- **Never claim visual verification without rendering.** A review based only on reading code is a code review; say so. "Looks right" requires the page to have been opened in a browser at the widths below.
- `DESIGN.md` wins over any skill, template or personal taste. If the review finds the system itself is wrong, propose an amendment to `DESIGN.md`; do not override it locally.
- Fix blocking findings before shipping. Record anything waived, with the reason, in the pull request.

## Workflow

1. **Code check (no browser).** Run Hallmark's static linter on the changed files. It reads `.tsx`, `.css` and Tailwind class strings offline:
   ```bash
   node .cursor/skills/hallmark/scripts/sloplint.mjs src --genre editorial --tier floor
   ```
   Fix every `FAIL`. Its findings that conflict with `DESIGN.md` (for example the Hallmark CSS stamp) are not required in this project.
2. **Render.** Start the dev server (`npm run dev`) and open the page in a browser.
3. **Inspect** at these widths: 375 (phone), 768 (tablet), 1280 (laptop), 1440 (desktop), 1920 (wide). Also once with reduced motion enabled (macOS: System Settings > Accessibility > Display > Reduce motion) and once with keyboard only.
4. **Walk the checklist below.** Note each finding with page, width and element.
5. **Fix, then re-inspect** the affected widths. Repeat until no blocking findings remain.
6. **Record new taste.** If the user corrected design decisions during the work, run `/learn-taste` so the rule lands in `DESIGN.md`.

## Checklist

Blocking items are marked **B**. Everything else is a finish item: answer it, don't ignore it.

### Hierarchy and composition
- **B** One clear focal point per screen; the eye knows where to start.
- **B** Exactly one `h1`; heading levels in order.
- The hero's headline, one sentence and the primary action are visible at 1280×800 without scrolling.
- Uses an allowed composition from `DESIGN.md`; asymmetry is deliberate, not accidental.
- Left-aligned by default; no more centred heading groups than left-aligned ones.

### Typography
- **B** Only Sofia Sans Condensed (display) and Sofia Sans (text); sizes come from the type scale tokens.
- **B** No eyebrows, no tracked uppercase labels, no single italic/bold/coloured word in a heading.
- Body measure ≤ 68ch; no widows on display headings at common widths; Turkish characters render in the right face (no fallback glyphs).
- Tabular figures in title blocks and tables.

### Color and surfaces
- **B** All colours come from tokens; no hex literals or `bg-[#…]` in components.
- **B** Text contrast ≥ 4.5:1 (≥ 3:1 for large text and control borders).
- Accent used only for actions, focus and current state; well under 5% of the screen.
- No gradients, glass, textures, shadows on page content, or cards inside cards.

### Spacing and layout
- Spacing comes from the scale; section rhythm uses `--space-section`.
- Container capped at 1440px; at 1920 the margins grow, the content does not.
- **B** No horizontal scroll at any width; nothing clipped or overlapping.

### Imagery
- **B** Real project photography only; every image has meaningful alt text.
- Correct aspect ratio, crop respects the subject (Sanity hotspot), no stretching.
- No text over photographs on mobile; on desktop only with a measured scrim.
- No layout shift while images load (explicit dimensions, LQIP placeholder).

### Motion
- **B** With reduced motion on, nothing moves and nothing is hidden.
- At most one orchestrated moment per page; no scroll-triggered reveals on every section, no parallax, no autoplay carousels.
- Only `transform`, `opacity`, `clip-path` animate; ease-out for entrances; UI feedback 150–250ms.
- Use `/review-animations` for a strict motion review when a page has animation.

### Interaction and accessibility
- **B** Every interactive element reachable by keyboard with a visible focus ring.
- **B** Touch targets ≥ 44px for primary actions.
- Skip link works; mobile menu traps focus and closes with Escape; carousel has labelled previous/next buttons.
- Forms: visible labels, text errors, a real submit destination.

### Responsive behaviour
- Layout reflows meaningfully at each width (not just shrinks); navigation usable on phone.
- Long Turkish words and project names wrap without breaking the layout (use `/break-ui` to test worst-case content).

### Copy
- **B** No invented numbers, clients, quotes, logos or awards.
- No banned phrases from `DESIGN.md`; sentence case; buttons name their action.

## Generic AI pattern scan

If any of these appear, the page is not done. Each is either removed or justified against `DESIGN.md`.

- Icon-in-circle feature triplets; uniform rounded card grids with identical soft shadows
- Animated stat counters, logo walls, testimonial carousels without supplied material
- Eyebrow labels, tracked caps, `01 / 02 / 03` markers on non-sequential content
- Meta strings joined with middle dots; arrows glued to link text; emoji as icons
- Purple/blue gradients, gradient blobs, glassmorphism, noise textures
- Cream background with serif display and terracotta accent; near-black with neon accent
- Slate grey with safety-orange accent (the construction-industry default)
- Fade-and-slide-up on every section; hover zoom on every image
- Closing slogan band ("Let's build the future together")
- Stock photos: hard hats, handshakes, blueprints, people pointing at screens

## Review report template

```markdown
## Design review: <page or component>
- Rendered: yes/no (browser, widths inspected) — if no, this is a code review only
- sloplint: <0 FAIL / findings>
- Blocking: <list, or none>
- Finish items: <list with decisions>
- Generic patterns found: <list, or none>
- DESIGN.md amendments proposed: <list, or none>
```
