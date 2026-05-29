# Arz_story_book UI

A reusable React + TypeScript component library built with Storybook.

## Tech Stack

- React
- TypeScript
- Storybook
- Vite

## Components

- Button
- Input
- Modal
- token

## Getting Started

```bash
npm install
npm run storybook
```

## Development

```bash
npm run dev
```

## Generate Components

This repository includes a scaffolding script to generate a full set of reusable components (TSX + CSS + Storybook stories).

Run the generator to create the component folders under `src/components`:

```bash
npm run generate:components
```

After generating, run Storybook to view and interact with the components:

```bash
npm install
npm run storybook
```

Each component follows a consistent folder pattern: `ComponentName/ComponentName.tsx`, `ComponentName.css`, `ComponentName.stories.tsx`, and `index.ts`.

You can customize or extend the generated components to match your design tokens and theming.