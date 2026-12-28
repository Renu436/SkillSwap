# SkillSwap

A student skill exchange platform where students can share what they know and learn what they need — no money required, just knowledge.

## Overview

SkillSwap connects students who want to teach their skills with students who want to learn them. The platform features skill browsing, search and filtering, a skill exchange request form, and a community section.

**Live features:**
- 12 skill cards across 6 categories (Programming, Design, Communication, Data & AI, Media, Marketing)
- Real-time search by name and description
- Category filtering with combined search+filter support
- Skill detail modal with focus trap
- Exchange request form with validation and localStorage persistence
- Responsive design for desktop, tablet, and mobile
- Smooth scroll navigation

## Tech Stack

- **React 19** — component-based UI
- **Vite 8** — build tool and dev server
- **JavaScript (ES modules)** — no TypeScript
- **CSS3** — component-scoped stylesheets with CSS custom properties
- **lucide-react** — icon library

## Project Structure

```
skillswap/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── App.css
│   ├── styles/
│   │   └── variables.css
│   ├── data/
│   │   └── skills.js
│   └── components/
│       ├── Navbar.jsx / Navbar.css
│       ├── Hero.jsx / Hero.css
│       ├── HowItWorks.jsx / HowItWorks.css
│       ├── ExploreSkills.jsx / ExploreSkills.css
│       ├── SkillCard.jsx / SkillCard.css
│       ├── SkillModal.jsx / SkillModal.css
│       ├── ExchangeForm.jsx / ExchangeForm.css
│       ├── Community.jsx / Community.css
│       └── Footer.jsx / Footer.css
```

## Setup and Development

**Prerequisites:** Node.js 18 or later, npm 9 or later.

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Lint source files
npm run lint
```

## Production Build

```bash
npm run build
```

Output is written to `dist/`. The entry point is `dist/index.html`. Assets are in `dist/assets/`.

```bash
# Preview the production build locally
npm run preview
```

## Deployment

The production build is a static website with no server-side routing requirements. It can be deployed to any static host (HostPeppy, GitHub Pages, Netlify, Vercel, etc.) by uploading the contents of the `dist/` folder.

The base path is `/` (Vite default), which is correct for root-domain hosting.

## Form Data Persistence

Skill exchange requests submitted through the form are saved to `localStorage` under the key `skillswap_submissions` as a JSON array. Each entry includes all form fields plus an `id` (timestamp) and `submittedAt` (ISO 8601 string).

## Browser Support

Targets modern evergreen browsers. CSS custom properties, `backdrop-filter`, and `grid` are used extensively.
