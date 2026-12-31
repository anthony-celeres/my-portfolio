# Anthony Celeres — Interactive macOS / iOS Portfolio

An interactive, responsive developer portfolio styled after a **MacBook (macOS) desktop** on wide screens and an **iPhone (iOS) Home Screen** on mobile devices. Built with React, TypeScript, Vite, and a custom GPU WebGL liquid-silk wallpaper shader.

## Features

- **macOS Lock Screen & Seamless Unlock** — Opens on a live Lock Screen with a real-time clock, portrait avatar, and smooth unlock transition (re-lock anytime from the `` menu or mobile `Lock` pill).
- **Live Dark WebGL Wallpapers** — Smooth 60/120fps GLSL shader with 4 dark themes (`Midnight Pro`, `Obsidian Ember`, `Abyssal Teal`, `Ultraviolet Noir`), anti-banding dithering, and `prefers-reduced-motion` support.
- **Draggable & 8-Direction Resizable Windows** — Native macOS traffic-light controls (close, minimize, zoom), window cascading/overlaying, and full edge/corner resizing on desktop.
- **Custom Cursor Trail** — Subtle emerald-teal (`#15B48D`) border-only pointer circle with 5 delayed trailing circles (desktop only).
- **6 Interactive Apps**
  - **Finder (`Projects`)** — Clean Browse View (Icon Grid & List View, live search, category tags) and full Detail View (`Overview` & `Architecture`), plus desktop app shortcuts.
  - **Photos** — Featured Portrait Home Screen widget and interactive Photos viewer with Favorites, Zoom, and Info inspector.
  - **Notes (`About Me`)** — Opens by default on unlock with sections for **About Me**, **Experience**, **Education**, **Certificates & Achievements**, and **Skills**.
  - **Terminal** — Interactive `zsh` prompt supporting `help`, `whoami`, `neofetch`, `projects`, `skills`, `open <app>`, `theme dark|light`, `wallpaper`, and `clear`.
  - **Preview (`Resume.pdf`)** — Formatted resume sheet with `Print / Save PDF` support.
  - **Mail (`Contact`)** — Compose form with one-click email copy and official **GitHub**, **LinkedIn**, and **X** logo links.
- **Spotlight Search (`⌘K` / `Ctrl+K`)** — Quick keyboard launcher for apps, projects, wallpapers, appearance mode, and contact email.
- **Mobile-First iOS Adaptation** — Square `1:1` Featured Photos widget paired with a 2×2 core apps grid, rounded iOS bottom-sheet apps with `‹ Home` navigation, floating `Search` & `Lock` pills, and a clean 4-icon Dock with no redundant browser header.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **WebGL (GLSL)** — Live animated wallpapers
- **Canvas 2D** — Smooth cursor trail
- **Lucide React** — Crisp UI iconography

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Customization

- **Profile, projects, experience, education, certificates & skills:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts)
- **Portrait photo:** Replace [`public/avatar.jpg`](public/avatar.jpg)
- **Themes & layout:** Edit [`src/index.css`](src/index.css)
