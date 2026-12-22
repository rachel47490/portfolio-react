# React Portfolio

A small React portfolio interface containing a navigation header and an interactive project counter.

## Features

- Portfolio header with active navigation state
- Navigation links for Home, Projects, and Contact
- Project counter with add and remove controls

## Project files

- `app.jsx` — main application component
- `header.jsx` — header and navigation component
- `projectcounter.jsx` — interactive project counter component

## Running the project

This repository currently contains React source files but no package manifest or application entry point. To use it in a standard React project, create or use a React application (for example, Vite), place these components in its source directory, and update the imports to match their locations.

`app.jsx` currently imports:

```jsx
import Header from "./components/Header";
import ProjectCounter from "./components/ProjectCounter";
```

The supplied component files are named `header.jsx` and `projectcounter.jsx` and are in the repository root. In a typical setup, move or copy them into `src/components/` (using matching capitalization), or update the imports to point to their actual locations.

Once set up in a React application, start it with the application's configured development command, commonly:

```bash
npm run dev
```
