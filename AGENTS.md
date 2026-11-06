# Web Development Guidelines & Standards

This workspace is designated for modern website and web application development. The agent must adhere to the following principles:

## 1. Architecture & Design Principles
- **Responsive & Mobile-First**: Build all layouts to adapt seamlessly across mobile (375px+), tablet (768px+), and desktop (1024px+ / 1440px+) screen widths.
- **Semantic HTML5 & Accessibility (a11y)**:
  - Use appropriate semantic tags (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`).
  - Ensure all interactive elements are keyboard navigable and have accessible names/labels (`aria-label`, `alt` tags on images).
  - Maintain WCAG 2.1 AA color contrast standards.
- **Modern Styling**: Favor utility-first CSS (Tailwind CSS) or CSS Modules with design tokens (colors, typography scales, spacing units).

## 2. Code Quality & Modularity
- **Component Breakdown**: Keep components focused, single-purpose, and well-composed. Break large views into reusable subcomponents.
- **Type Safety**: Use strict TypeScript definitions for component props, state, and API models whenever TypeScript is enabled.
- **State Management**: Keep state as local as possible. Lift state up or use lightweight stores only when shared across distinct tree branches.

## 3. Development & Verification Workflow
- **Local Dev Server**: Always check package dependencies and run commands using proper Windows-compatible syntax (e.g., `npm.cmd`).
- **Pre-Completion Verification**:
  - Test responsive breakpoints before considering a UI feature done.
  - Verify that there are no unhandled JavaScript errors, missing assets, or console warnings.
  - Run build checks (`npm.cmd run build` or framework equivalent) to catch syntax and bundling issues early.
