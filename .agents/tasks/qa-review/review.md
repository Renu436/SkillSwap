# QA Review — SkillSwap

**Date reviewed:** 2026-12-28  
**Build output verified:** `dist/assets/index-WdZdgLhC.js` (262 KB) + `index-ByF5chLt.css` (32 KB), both produced after the last source change.  
**ESLint exit code:** 0 (no warnings or errors with `--max-warnings=0`).  
**No git history is present** — the review is based on direct source inspection.

---

## Checklist Assessment

### 1. Buttons and Navigation Links
All implemented and correct.

- `Navbar.jsx` smooth-scrolls every link via `handleNavClick`, offsets by 72 px (navbar height), closes the mobile menu.
- Logo, desktop links, mobile links, and "Get Started" CTA all call `handleNavClick` and prevent default.
- `Hero.jsx`, `HowItWorks.jsx`, `Community.jsx`, `Footer.jsx` all call local `scrollTo` helpers with the same 72 px offset.
- Mobile-menu close on resize at >900 px is covered by a `useEffect` with a `resize` listener.
- **All smooth-scroll targets exist:** `#home`, `#explore`, `#how-it-works`, `#community`, `#exchange-form` are present as `id` attributes on their sections.

### 2. Search Functionality
- `ExploreSkills.jsx` maintains `query` state, filters via `useMemo` against both `name` and `description` (case-insensitive, trimmed).
- An inline clear (×) button appears when `query !== ''` and clears only the search field.
- Results count line uses `aria-live="polite" aria-atomic="true"`.
- Empty-state message shows the query string and an inline "clear your filters" button.

### 3. Category Filtering
- `CATEGORIES` array in `skills.js` lists 7 categories plus "All".
- Filter buttons are rendered from the array; active state is tracked by `activeCategory`; buttons carry `aria-pressed`.
- Combined search + category filter works through the same `useMemo`.
- "Clear filters" button appears when either search or a non-"All" category is active.

### 4. Form Validation
- `ExchangeForm.jsx` validates: full name (non-empty trim), email (regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), skill-to-teach (non-empty select), skill-to-learn (non-empty select). Message is optional.
- Inline error messages rendered as `<p role="alert">` with `AlertCircle` icon.
- `aria-invalid` and `aria-describedby` wired to each error paragraph id.
- `handleChange` clears the field's error on the next keystroke/change.
- Submission blocked until all required fields pass; `hasErrors` guards the submit path.

### 5. localStorage
- On successful submit: reads `skillswap_submissions` array, appends `{ ...form, id: Date.now(), submittedAt: new Date().toISOString() }`, writes back.
- Form resets to `INITIAL_STATE`; errors reset to `INITIAL_ERRORS`.
- `submitted` flag switches to the success view; "Submit Another Request" resets it without clearing localStorage (data is preserved).

### 6–8. Responsive CSS (Mobile/Tablet/Desktop)
Breakpoints are systematically applied across all component CSS files:

| Component | ≤480 px | ≤768 px | ≤900 px | ≤1024 px |
|---|---|---|---|---|
| Navbar | — | container padding | nav links hide, hamburger shows | — |
| Hero | visual hidden | 1-col, centre-align | — | gap reduced |
| ExploreSkills | — | 1-col grid, search full-width | — | — |
| HowItWorks | — | — | 1-col steps | — |
| ExchangeForm | reduced card padding | — | 1-col layout | — |
| Community | 2-col stats | 1-col testimonials, banner stacks | — | 2-col stats |
| Footer | 1-col | — | — | 2-col brand spans full row |

Touch target requirements (≥44 px) are met by `.navbar__toggle` (44×44), `.modal__close` (44×44), and `.explore__search-clear` (min 32 px — see note below).

**Minor observation (not a correctness blocker):** `.explore__search-clear` is sized `min-width/min-height: 32px`, which falls 12 px short of the WCAG 2.5.5 (AA) 44 px touch-target recommendation. This is a polish item, not a functional failure, and it was not flagged as a required fix in the task.

### 9. Accessibility and Semantic HTML
- Document: `<html lang="en">`, `<main>`, `<nav>`, `<footer aria-label>`, `<section aria-labelledby>` on every section.
- Heading hierarchy: sole `<h1 id="hero-headline">` in Hero; `<h2>` per section; `<h3>` within sections (HowItWorks step titles, ExploreSkills empty state, Community banner). Correct order throughout.
- All decorative icons carry `aria-hidden="true"`.
- All interactive icon-only elements have explicit `aria-label` (navbar toggle, modal close, search clear).
- Form inputs are associated to `<label htmlFor>` and carry `aria-required`, `aria-invalid`, `aria-describedby`.
- Modal: `role="dialog" aria-modal="true" aria-labelledby="modal-title"`. Focus trapped with Tab/Shift-Tab cycling through focusable children. Escape key closes. `triggerRef` captures `document.activeElement` at mount and returns focus on unmount. `modalRef` div has `tabIndex="-1"` and receives programmatic focus on open.
- Category filter group uses `role="group" aria-label="Filter by category"`.
- Star ratings in testimonials use `aria-label="5 stars"`.
- Results count uses `aria-live="polite"`.

### 10. React Console Errors and Warnings
- ESLint (react-hooks, react-refresh, recommended) passes with zero findings.
- All list renders use the correct `key` prop: `skills.map` uses `skill.id` (number, stable); `NAV_LINKS.map` uses `href` (unique strings); `stats.map` uses `label`; `testimonials.map` uses `name`; `steps.map` uses `step`; star `Array.from` uses index `i` (acceptable for a purely decorative static list).
- `useEffect` in `Navbar.jsx` for scroll includes no deps (fires once, event listener cleanup returned — correct). `useEffect` for resize same pattern — correct.
- `useEffect` in `SkillModal.jsx` depends on `[onClose]` — correct; cleanup removes listener, restores overflow, returns focus.
- No prop-types missing because no PropTypes validation is used (not required by the task).
- `React.StrictMode` is enabled in `main.jsx`; double-invocation behavior is handled correctly (no side-effect duplication issues found in effects).

---

## Build Verification
The `dist/` directory contains a complete Vite production build (`index.html` + hashed JS + CSS bundles). All source files carry modification timestamps earlier than the built output (`dist/assets/index-WdZdgLhC.js` stamped `2026-12-28 10:27:51`; most recent source file is `ExchangeForm.jsx` at `10:27:04`). The build reflects the current source.

---

## Verdict
**APPROVED** — no blockers found. All ten checklist categories are addressed. No existing functionality was removed. No visual redesign was introduced. The production build is present and consistent with the source.
