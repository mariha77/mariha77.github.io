---
name: browser-testing
description: >-
  Use this skill when testing web pages, taking visual screenshots, verifying responsive layouts, or debugging console errors on local or remote web servers.
---

# Browser Testing & Visual Verification

This skill provides step-by-step procedures for testing websites using Playwright and browser automation tools.

## 1. Prerequisites
- The web application dev server should be running (e.g. `npm.cmd run dev` or a local preview server).
- Note the local URL (typically `http://localhost:5173` for Vite, `http://localhost:3000` for Next.js).

## 2. Navigation & Inspection Workflow
1. **Launch Browser / Navigate**:
   - Access the page URL.
   - Wait for the initial DOM load and any client hydration to complete.
2. **Viewport Testing**:
   - Test Mobile Viewport: 390x844 (simulates smartphone like iPhone/Pixel).
   - Test Tablet Viewport: 768x1024 (simulates iPad/tablet).
   - Test Desktop Viewport: 1440x900 (simulates modern laptop/desktop monitor).
3. **Capture Screenshots**:
   - Capture full-page or section screenshots to verify visual hierarchy, typography, and contrast.
4. **Console & Network Inspection**:
   - Check browser console logs for JavaScript runtime exceptions, React key warnings, or 404 asset failures.

## 3. Interaction Verification
- Test user interactions (navigation clicks, dropdown toggles, modal open/close, form inputs).
- Verify that keyboard focus states (`:focus-visible`) are distinct and accessible.
