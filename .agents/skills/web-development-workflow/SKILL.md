---
name: web-development-workflow
description: >-
  Use this skill when initializing, developing, structuring, or refining websites and web applications in this repository.
---

# Web Development Workflow

This skill outlines the structured process for building high-quality, responsive websites from initialization to final verification.

## 1. Project Scaffolding & Setup
- When creating a new project or sub-module, select modern tooling suited for fast iteration (e.g., Vite + React/TypeScript, Next.js, or Astro).
- On Windows systems, always use `npm.cmd` or `npx.cmd` when invoking package manager scripts.
- Ensure standard dependencies are configured:
  - Framework runtime and TypeScript configuration
  - Styling engine (e.g., Tailwind CSS, PostCSS)
  - Iconography (e.g., Lucide Icons)
  - Linting & formatting (ESLint, Prettier)

## 2. Component Design & Assembly
1. **Define Design Tokens**: Establish clear color palettes (primary, secondary, neutral, accent), typography hierarchies, and spacing scales.
2. **Component Hierarchy**:
   - Layout components (`Navbar`, `Footer`, `Sidebar`, `Shell`)
   - Section components (`Hero`, `Features`, `PortfolioGrid`, `ContactForm`)
   - Reusable UI atoms (`Button`, `Card`, `Badge`, `Modal`, `Input`)
3. **Accessibility**:
   - Provide explicit `alt` text for imagery.
   - Use semantic interactive tags (`<button>`, `<a>`) rather than `<div>` with click listeners.
   - Include ARIA attributes where semantic HTML is insufficient.

## 3. Responsive Verification
- Verify layout behavior at standard breakpoints:
  - Mobile: `375px - 480px`
  - Tablet: `768px - 1024px`
  - Desktop: `1280px+`
- Ensure text scales comfortably without horizontal overflow (`overflow-x: hidden`).

## 4. Build & Production Check
- Execute the build command to ensure zero TypeScript errors or bundling failures:
  `npm.cmd run build`
- Validate that all imports, asset paths, and environment variables resolve correctly.
