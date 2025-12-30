# Kisenkyo

![Kisenkyo Landing Page](src/assets/preview.jpg)

  A polished, component-driven Vite + React landing site built from a Figma design. Ready to be used as a marketing/brand landing template, multilingual site starter, or component/design-system seed.

  Table of contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Using as a Template](#using-as-a-template)
- [Deployment](#deployment)
- [Development Recommendations](#development-recommendations)
- [Contributing](#contributing)

  ## Project Overview

  - **Description:** A landing-site codebase with modular UI primitives and content sections (Hero, Header, About, Testimonials, Instagram feed, CTA). It’s designed to match a Figma design and is structured for reuse.
  - **Figma source:** <https://www.figma.com/design/lnbAPAJqKtBxdKGeGyEigq/Kisenkyo>
  - **Use cases:** SaaS landing, product marketing, agency/portfolio site, multilingual marketing starter, component library starter.

  ## Features

  - **Componentized UI:** Reusable components and a `src/components/ui` primitives folder (alerts, buttons, dialogs, inputs, etc.).
  - **Prebuilt sections:** `Hero`, `Header`, `About`, `Testimonials`, `InstagramFeed`, and `FinalCTA` components ready to customize.
  - **Localization foundation:** `src/lib/LanguageContext.tsx` and `src/lib/translations.ts` to add or extend translations.
  - **Modern toolchain:** Vite + React with TypeScript-ready `.tsx` components and a fast dev experience.
  - **Centralized styles:** Global styles in `index.css` and `src/styles/globals.css` for easy theming.

  ## Tech Stack

  - Vite
  - React (TypeScript / .tsx)
  - Plain CSS / utility styles (see `index.css` and `src/styles/globals.css`)

  ## Getting Started

  Clone the repo and install dependencies:

  ```bash
  git clone https://github.com/<your-org>/Kisenkyo.git
  cd Kisenkyo
  npm install
  # or with pnpm:
  # pnpm install
  ```

  Run the dev server:

  ```bash
  npm run dev
  # or with pnpm:
  # pnpm dev
  ```

  Build for production:

  ```bash
  npm run build
  ```

  Preview the production build locally:

  ```bash
  npm run preview
  ```

  If you encounter errors running the dev server, ensure your Node version meets the project's requirement (commonly Node 16+ or 18+ for modern Vite projects).

  ## Project Structure

  - `src/`
    - `App.tsx`, `main.tsx`, `index.css` — app entry and global styles
    - `components/` — page sections and features (Hero, Header, About, Testimonials, InstagramFeed, FinalCTA)
    - `components/ui/` — design primitives (button, dialog, alert, input, form controls, etc.)
    - `lib/LanguageContext.tsx` & `lib/translations.ts` — localization foundation
    - `styles/` — `globals.css`
    - `assets/` — static images and icons
  - `vite.config.ts` — Vite configuration
  - `package.json` — scripts and dependencies

  See the `src/components` folder for section-level examples and `src/components/ui` for component primitives you can extract or publish.

  ## Using as a Template

  - Replace content: update copy and images in the `components` to reflect your brand.
  - Theme/customize: change CSS variables or global styles in `index.css` / `src/styles/globals.css`.
  - Localization: extend `src/lib/translations.ts` and wrap components with `LanguageContext`.
  - Make dynamic: replace static data with API-driven content or a headless CMS (Contentful, Sanity, Strapi).
  - Extract components: publish `src/components/ui` as a standalone package or move to a design-system mono-repo.

  ## Deployment

  Deploy to Vercel or Netlify — both support Vite projects out of the box.

  Example Vercel settings:
  - Build command: `npm run build`
  - Output directory: `dist`

  Add any runtime environment variables (CMS keys, API tokens) using your platform's dashboard.

  ## Development Recommendations

  - Add Storybook to document and visually test UI primitives.
  - Add ESLint and Prettier with a lint script in `package.json`.
  - Add GitHub Actions to run `npm ci` and `npm run build` on PRs.
  - Add accessibility checks (axe) and visual regression tests if design precision is important.

  ## Contributing

  - Fork the repo and create a feature branch.
  - Keep changes focused to a single area (component, design token, or page section).
  - For major changes, open an issue to discuss the approach before implementing.
  