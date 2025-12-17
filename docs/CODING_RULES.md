# Coding Rules

## Scope
- Client-only. No backend. No API routes. No DB.
- Features: input, list, preview, print, simple history.

## Language
- TypeScript only
- No JavaScript files

## React
- Functional components only
- No class components
- Keep pages thin; logic goes into hooks/lib

## Styling
- TailwindCSS only
- shadcn/ui for UI components
- No CSS modules, no SCSS

## State
- useState, useReducer, custom hooks
- History persisted via localStorage (lib/storage.ts)

## File Rules
- Follow folder structure in PROJECT_STRUCTURE.md
- Components in /components
- Logic in /hooks or /lib

## QR
- Client-side rendering only
- SVG output preferred

## AI Output Rules
- Must output complete, valid code
- Must not generate API endpoints
- Must follow coding rules strictly
