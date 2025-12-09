# Learning Sessions Browser

A React + TypeScript application for browsing and searching AI learning sessions.

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Features

- Browse learning sessions with details (title, tags, duration, difficulty, popularity)
- Search sessions by title (case-insensitive, 300ms debounce)
- Sort by popularity (ascending/descending, stable sort)
- Mark sessions as complete/incomplete (in-memory state)
- Error simulation for testing error handling
- Loading and error states with retry functionality
- Full keyboard navigation and accessibility support

## Project Structure

- `src/components/` - React components
- `src/types.ts` - TypeScript type definitions
- `src/utils/` - Utility functions and tests
- `public/sessions.json` - Session data
- `DECISION_LOG.md` - Design decisions and implementation notes

## Build

To create a production build:

```bash
npm run build
```
