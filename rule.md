# 🎮 Game Style Portfolio – AI Instruction File

## 🎯 Objective

Build a **developer portfolio website** that looks and feels like a **video game UI (8-bit / retro / cyberpunk)** using React + TailwindCSS.

---

## ⚠️ Core Rule (VERY IMPORTANT)

* Use **8bitcn components** if available
* If NOT available → fallback to **shadcn/ui** and **force custom styling into pixel-art / game UI**
* DO NOT leave default styling → must transform into game interface

---

## 🎮 Design System

### Style Requirements

* 8-bit / pixel-art UI
* Retro arcade + cyberpunk aesthetic
* Dark background with neon colors
* NO rounded corners (pixel = sharp edges)

### Colors

* Primary → neon blue
* Secondary → neon purple
* Accent → neon green
* Background → very dark (almost black)

---

## 🎨 Theme (Use This CSS)

```css
:root {
  --radius: 0rem;

  /* 🎮 GAME BACKGROUND */
  --background: oklch(0.12 0.02 260);
  --foreground: oklch(0.95 0.02 260);

  /* UI panels */
  --card: oklch(0.18 0.03 260);
  --card-foreground: oklch(0.95 0.02 260);

  --popover: oklch(0.18 0.03 260);
  --popover-foreground: oklch(0.95 0.02 260);

  /* 🎮 NEON PRIMARY (cyber blue) */
  --primary: oklch(0.7 0.25 250);
  --primary-foreground: oklch(0.1 0 0);

  /* 🎮 SECONDARY (purple neon) */
  --secondary: oklch(0.6 0.25 300);
  --secondary-foreground: oklch(0.95 0 0);

  /* muted UI */
  --muted: oklch(0.25 0.02 260);
  --muted-foreground: oklch(0.7 0.02 260);

  /* accent (green cyber) */
  --accent: oklch(0.7 0.22 140);
  --accent-foreground: oklch(0.1 0 0);

  /* danger */
  --destructive: oklch(0.7 0.25 30);

  /* borders */
  --border: oklch(0.35 0.03 260);
  --input: oklch(0.3 0.03 260);

  /* glow ring */
  --ring: oklch(0.7 0.25 250);

  /* charts (optional neon palette) */
  --chart-1: oklch(0.7 0.25 250);
  --chart-2: oklch(0.7 0.25 140);
  --chart-3: oklch(0.7 0.25 300);
  --chart-4: oklch(0.8 0.2 60);
  --chart-5: oklch(0.75 0.22 20);

  /* sidebar */
  --sidebar: oklch(0.15 0.02 260);
  --sidebar-foreground: oklch(0.95 0.02 260);

  --sidebar-primary: oklch(0.7 0.25 250);
  --sidebar-primary-foreground: oklch(0.1 0 0);

  --sidebar-accent: oklch(0.6 0.25 300);
  --sidebar-accent-foreground: oklch(0.95 0 0);

  --sidebar-border: oklch(0.35 0.03 260);
  --sidebar-ring: oklch(0.7 0.25 250);
}

/* DARK giữ giống root để consistent game theme */
.dark {
  --background: oklch(0.12 0.02 260);
  --foreground: oklch(0.95 0.02 260);
}
```

---

## 🧱 Component Rules

You MUST implement or use equivalents of:

### Button

* Square edges
* Neon border
* Glow on hover

### Card

* Looks like game panel
* Strong border + shadow glow

### Modal

* Styled like game dialog box
* Centered with pixel border

### Navbar

* Game menu style (Start / About / Missions / Contact)

### Progress Bar

* Must look like HP / XP bar

### Avatar Panel

* Character info UI (RPG style)

---

## ✨ Required Effects

### Pixel Border

```css
.pixel-border {
  border: 2px solid hsl(var(--primary));
  box-shadow:
    0 0 8px hsl(var(--primary)),
    inset 0 0 4px hsl(var(--primary));
}
```

### CRT Effect

```css
.crt::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent,
    transparent 2px,
    rgba(0,0,0,0.3) 3px
  );
}
```

### Font

Use:

```
Press Start 2P
```

---

## 📄 Page Structure

### 1. Hero (Game Start Screen)

* Big title = player name
* Subtitle = role
* Button: **Start Game**
* Optional: typing animation

---

### 2. About (Character Stats)

* RPG-style stats panel
* Include:

  * Name
  * Role
  * Description
* Skills = XP bars

---

### 3. Projects (Missions)

* Each project = mission card
* Hover → glow effect
* Click → open modal

Each project includes:

* Title
* Description
* Tech stack
* Demo link

---

### 4. Skills (Skill Tree)

* Display as grid or tree
* Pixel-style icons

---

### 5. Contact (Terminal UI)

* Looks like command line
* Inputs styled like terminal

---

## ⚙️ Technical Requirements

* React or Next.js
* TailwindCSS
* Component-based structure
* Reusable components
* Responsive design

---

## 🚀 Extra Features (HIGH PRIORITY)

* Fake **game loading screen**
* Hover / click animations
* Typing text effect
* Optional: sound effects
* Optional: custom pixel cursor

---

## 📦 Output Rules

* Provide FULL working code
* Split into components:

  * Hero
  * About
  * Projects
  * Skills
  * Contact
* Include all styling
* No explanation → only code

---

## 🎯 Final Goal

The final result MUST feel like:

> 🎮 “An interactive game interface, not a normal website”
