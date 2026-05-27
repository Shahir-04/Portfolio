# Portfolio Precision Animation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Anime.js-driven Precision System animations across the portfolio for hero, scroll reveals, hover interactions, metrics, and skill bars.

**Architecture:** Add a single animation controller in `src/animations.js` and expose semantic animation hooks from existing React components. CSS provides stable initial states, scan-line accents, hover baselines, and reduced-motion fallback.

**Tech Stack:** Vite, React 19, Anime.js, CSS, IntersectionObserver, Node regression script.

---

## File Structure

- Create `src/animations.js`: initialize Anime.js timelines, observers, hover listeners, metric counters, skill bar fills, pointer/scroll hero motion, and cleanup.
- Create `scripts/check-animations.cjs`: regression check for dependency, controller, app initialization, hooks, and reduced-motion CSS.
- Modify `package.json`: add `animejs` and `check:animations`.
- Modify `src/App.jsx`: initialize and cleanup animation controller.
- Modify `src/components/*.jsx`: add semantic data hooks.
- Modify `src/index.css`: add animation initial states, scan-line visuals, hover polish, utility support, and reduced-motion fallback.

## Tasks

### Task 1: Regression Check

**Files:**
- Create: `scripts/check-animations.cjs`
- Modify: `package.json`

- [ ] Write a Node script that fails until `animejs`, `src/animations.js`, `initPortfolioAnimations`, data hooks, and reduced-motion CSS exist.
- [ ] Add `"check:animations": "node scripts/check-animations.cjs"` to `package.json`.
- [ ] Run `npm.cmd run check:animations`; expected result before implementation is failure.

### Task 2: Dependency and Controller

**Files:**
- Modify: `package.json`
- Create: `src/animations.js`
- Modify: `src/App.jsx`

- [ ] Install `animejs`.
- [ ] Implement `initPortfolioAnimations()` with reduced-motion detection and cleanup.
- [ ] Wire it from `App.jsx` using `useEffect`.
- [ ] Run `npm.cmd run check:animations`; expected result should move closer to passing after hooks are added.

### Task 3: JSX Animation Hooks

**Files:**
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/About.jsx`
- Modify: `src/components/Skills.jsx`
- Modify: `src/components/Projects.jsx`
- Modify: `src/components/Experience.jsx`
- Modify: `src/components/Contact.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/Footer.jsx`

- [ ] Add `data-animate-section` to sections.
- [ ] Add `data-animate-item` to labels, headings, paragraphs, CTAs, and grouped content.
- [ ] Add `data-animate-card` and `data-hover-lift` to cards and repeated blocks.
- [ ] Add `data-animate-metric` to hero metric values that should count/reveal.
- [ ] Add `data-animate-skill-bar` with `data-skill-value` to skill progress bars.

### Task 4: CSS Motion Layer

**Files:**
- Modify: `src/index.css`

- [ ] Add initial hidden states for animation hooks.
- [ ] Add `.is-visible` static fallback state.
- [ ] Add hero scan-line and hover accent CSS.
- [ ] Add `@media (prefers-reduced-motion: reduce)` to disable transitions/animations and reveal content.

### Task 5: Verification

**Files:**
- Build output only.

- [ ] Run `npm.cmd run check:animations`; expected: pass.
- [ ] Run `npm.cmd run build`; expected: pass.
- [ ] Open `http://localhost:5173/#home` in the in-app browser.
- [ ] Verify computed styles and console errors.
- [ ] Visually check hero entrance, scroll reveal, card hover, skill bars, and reduced layout stability.

## Self-Review

This plan covers the approved spec: Anime.js dependency, centralized controller, hero motion, scroll reveal, hover interactions, metrics, skill bars, reduced motion, build and browser verification. There are no deferred implementation placeholders.
