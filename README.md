# Game Style Portfolio

A developer portfolio website with a retro 8-bit/pixel-art game aesthetic built with Next.js and TailwindCSS.

## Features

- 🎮 Game-style UI with pixel borders and neon colors
- 📱 Responsive design
- ⚡ Fast loading with Next.js
- 🎨 Custom CSS animations and effects
- 🖥️ Terminal-style contact section
- 📊 RPG-style character stats
- 🎯 Mission-based project showcase

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** TailwindCSS
- **UI Components:** Radix UI
- **Font:** Press Start 2P (Google Fonts)
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main page
│   └── globals.css     # Global styles with game theme
├── components/
│   ├── Hero.tsx        # Game start screen
│   ├── About.tsx       # Character stats
│   ├── Projects.tsx    # Missions showcase
│   ├── Skills.tsx      # Skill tree
│   ├── Contact.tsx     # Terminal interface
│   ├── Navbar.tsx      # Game menu
│   ├── LoadingScreen.tsx # Fake loading screen
│   └── ui/             # Reusable UI components
└── rule.md             # Design specifications
```

## Design System

- **Colors:** Neon blue, purple, green on dark background
- **Typography:** Press Start 2P font for game feel
- **Borders:** Sharp pixel edges (no rounded corners)
- **Effects:** CRT scanlines, glow effects, pixel borders

## Customization

Edit the theme colors in `app/globals.css` to match your preferences. The design follows the specifications in `rule.md`.