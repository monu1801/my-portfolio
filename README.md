# Monu Kumar — Developer Portfolio

A premium, futuristic personal portfolio website built with React, Three.js, and motion-driven UI.

## Tech Stack

- **React + Vite** — fast frontend development and build tooling
- **Tailwind CSS (v4)** — utility-first styling
- **Three.js + React Three Fiber + Drei** — interactive 3D hero scene
- **GSAP + ScrollTrigger** — scroll-based animation
- **Framer Motion** — UI reveal and interaction animations
- **Lucide React** — icons

## Features

- Futuristic dark UI with emerald accent system
- Interactive 3D hero object (metallic core, rings, particles, mouse parallax)
- Smooth scroll navigation with active section indicator
- Responsive layout (desktop, tablet, mobile)
- Animated project, skills, education, and certification sections
- Downloadable resume (`public/resume.pdf`)
- Contact form frontend demo (opens your email client with a pre-filled message)

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/    # UI sections and visual components
  data/          # Resume-driven content (single source of truth)
  App.jsx        # App composition
  main.jsx       # Entry point
  index.css      # Global styles / theme tokens
public/
  resume.pdf     # Downloadable resume
  favicon.svg
```

## Notes

- Content is based on Monu Kumar's resume details (no invented experience or stats).
- GitHub project links are intentionally omitted because no public repository URLs were provided.
- The contact form is a frontend demo (no backend/email service configured).
