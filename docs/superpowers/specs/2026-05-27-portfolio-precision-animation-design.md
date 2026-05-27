# Portfolio Precision Animation Design

Date: 2026-05-27

## Goal

Make the portfolio feel interactive, polished, and visually appealing across hover and scroll interactions using Anime.js. The selected direction is **Precision System** with controlled deep motion: technical staggered reveals, scanning accents, metric counters, skill bar fills, subtle card lifts, and a deeper animated hero without turning the site into a heavy cinematic/glow interface.

## Current Context

The app is a Vite React portfolio with sections for navigation, hero, about, skills, projects, experience, contact, and footer. Styling is currently handled in `src/index.css`, including a local utility layer for Tailwind-style JSX classes. There is no animation framework installed yet. Existing motion is limited to CSS transitions, smooth scrolling, and a simple fade/bounce animation.

## Selected Approach

Use Anime.js as a centralized animation layer, not scattered imperative code inside every component. Components will expose semantic hooks with data attributes and class names, and one controller will initialize page-load, scroll-triggered, and hover animations.

This keeps the animation system understandable and avoids duplicating animation code across components.

## Animation Behaviors

### Hero

- Run a boot-style page entrance sequence on load.
- Reveal the system badge, headline lines, supporting text, CTAs, and stat cards with staggered timing.
- Add subtle deep motion to the hero image/grid layer using pointer movement and scroll position.
- Add a technical scan-line accent that moves through the hero without blocking text readability.
- Animate metric values when visible.

### Scroll Reveals

- Use `IntersectionObserver` to trigger sections when they enter the viewport.
- Stagger labels, headings, paragraphs, cards, timeline entries, project cards, skill groups, and contact form fields.
- Trigger each reveal once per page load to avoid noisy repeated motion.
- Keep layout stable by animating opacity and transform only.

### Hover Interactions

- Buttons get precise arrow/line motion and subtle background/border emphasis.
- Cards lift slightly with border-color and accent-line changes.
- Project cards animate icon containers, index numbers, and tech tags.
- Skill cards emphasize the hovered bar/icon without reshuffling layout.
- Footer social links and nav links get restrained blue accent movement.

### Skills and Metrics

- Skill bars should start collapsed and fill to their intended percentage when the skills section appears.
- Metric counters should animate from zero to the displayed target where the text is numeric enough to parse.
- Non-numeric metric text should reveal with a stagger rather than forced number parsing.

## Architecture

Add:

- `animejs` dependency.
- `src/animations.js` for animation setup and cleanup.

Update:

- `src/App.jsx` to initialize animations after render.
- Section/component JSX to add semantic data hooks such as:
  - `data-animate-section`
  - `data-animate-item`
  - `data-animate-card`
  - `data-animate-metric`
  - `data-animate-skill-bar`
  - `data-hover-lift`
- `src/index.css` for initial hidden/reveal states, scan-line visuals, hover affordance baseline styles, and reduced-motion fallbacks.

## Accessibility and Performance

- Respect `prefers-reduced-motion: reduce`.
- Avoid layout-thrashing animation properties; prefer `transform` and `opacity`.
- Use observers and event listeners with cleanup.
- Keep animations short, readable, and non-blocking.
- Preserve keyboard navigation and focus visibility.

## Testing and Verification

Add a lightweight regression check that confirms:

- Anime.js is listed as a dependency.
- The animation controller file exists.
- The app initializes the animation controller.
- Expected data animation hooks exist in the rendered source.
- CSS includes reduced-motion handling.

Verification should include:

- `npm.cmd run build`
- Browser inspection of `http://localhost:5173/#home`
- Console log check for errors
- Visual check that hero, scroll reveal, hover states, and skill bars behave correctly

## Out of Scope

- Changing the portfolio content or copy.
- Redesigning the layout.
- Adding heavy 3D/canvas scenes.
- Adding broad new color palettes outside the current monochrome and electric-blue system.
