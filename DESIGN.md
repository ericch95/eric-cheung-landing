# Design

## Visual Theme

"Instrument, not brochure" — a control room after hours. Deep indigo drenches the entire surface (not a neutral bg with a blue accent bolted on); near-white type sits on top with total confidence. One warm coral-red accent cuts through sparingly for the CTA and links. The page reads as engineered and composed, never decorative. Airy layout: one strong statement per screen, generous space between sections, no card grids.

## Color Palette (OKLCH)

```css
--bg: oklch(0.26 0.080 230);       /* deep indigo — the drenched surface, used everywhere */
--surface: oklch(0.32 0.085 230);  /* bg lifted slightly — section dividers, the beyond-work panel */
--ink: oklch(0.95 0.015 230);      /* near-white body/headline text */
--muted: oklch(0.62 0.030 230);    /* secondary text, meta labels, dates */
--accent: oklch(0.70 0.190 35);    /* warm coral-red — CTA, links, small marks only */
--accent-ink: oklch(0.98 0.005 35); /* white text on filled accent surfaces */
```

Strategy: **Drenched**. No light mode — the deep indigo surface is the brand, not a theme option. Accent is used at low frequency by design: the contact CTA, inline links, and the small tag marks on selected work. It never becomes a second background color.

## Typography

- **Space Grotesk** — headlines and body both, at different weights/sizes. One geometric sans family carries the whole page so nothing feels mismatched or template-assembled.
- **Space Mono** — its monospace sibling, used only for dates, project tech-tags, and small meta labels. One deliberate technical accent, not a terminal takeover.
- Hero display size: `clamp(2.5rem, 6vw + 1rem, 5.5rem)`, letter-spacing `-0.02em`, `text-wrap: balance`.
- Body max width: 65ch.
- Weight scale: 700 for display/section headings, 500 for emphasis, 400 for body.

## Layout

Single column, generous vertical rhythm (`clamp()`-based section padding, larger than typical SaaS pages — this page is meant to feel unhurried). Sections, top to bottom:

1. **Hero** — name + one direct sentence establishing who Eric is now.
2. **Current focus** — short paragraph, plainspoken.
3. **Selected work** — vertical list (not cards): title, one-line description, mono tech-tags, a link. Full-width rows, generous space between entries.
4. **Bio** — compact, fact-forward career history. No padded prose.
5. **Beyond work** — dedicated small section: snowboarding/backcountry (Tateyama, Nov 2025), gym discipline (8kg in months via program + diet), dragon boating. Same direct voice, not softened into generic "hobbies" copy.
6. **Contact** — the visual climax of the page: large email + LinkedIn CTA, not a footer afterthought.
7. **Footer** — minimal, small type, copyright only.

## Components

- **CTA link** (email/LinkedIn): large text link in `--accent` color, no button chrome/borders — the color and size are the affordance.
- **Project row**: signal mark + title (Space Grotesk, bold, large) + description (body) + tag row (Space Mono, `--muted`, small, uppercase-free — no eyebrow-style tracked caps).
- **Signal Trace** (`app/components/graphics.tsx`): one motif, two scales, both rendered as `--ink`/`--muted` strokes only (never `--accent`, preserving accent scarcity). `HeroSignalTrace` — a full-width hairline instrument-readout line (irregular spikes, not a smooth wave or a candlestick/finance chart) pinned to the bottom edge of the hero, decoupled from the text flow. `ProjectMark` — a miniature version of the same shape, placed before each Selected Work and Bio row title. Deliberately excluded from Beyond Work, Current Focus, and Contact — those are prose, not lists, and the personal section shouldn't inherit finance/engineering-coded visual language.
- **Section heading**: Space Grotesk bold, no numbered markers, no tracked-caps eyebrows above them — sections are separated by whitespace and scale, not by decorative labels.
- Focus states: visible `--accent` outline on all interactive elements for keyboard nav.

## Motion

One deliberate moment: the hero `HeroSignalTrace` draws itself in once on page load (`stroke-dashoffset`, ~900ms, ease-out-quart, small delay so it doesn't compete with headline paint). Pure CSS keyframe, no JS, no scroll-trigger. `prefers-reduced-motion: reduce` snaps it to fully-drawn immediately — the headline/subhead never depend on the animation firing. Everywhere else stays static: no scroll-triggered reveals, no hover transforms beyond simple color/opacity transitions on links.
