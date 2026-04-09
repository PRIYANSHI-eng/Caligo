# Caligo — Premium Wall Calendar

A polished, full-screen interactive wall calendar built with **Next.js 16**, **Framer Motion**, and **Tailwind CSS v4**. Crafted as a frontend engineering challenge submission.

---

## ✨ Live Demo

> Deploy via [Vercel](https://vercel.com) — see deployment section below.

---

## 📸 Preview

The interface features a full-screen immersive 60/40 split layout — a parallax hero image panel on the left and an interactive glassmorphism calendar + notes stack on the right.

---

## 🎯 Features

### Core Requirements

| Feature | Implementation |
|--------|---------------|
| **Wall Calendar Aesthetic** | Full-screen 60/40 split — hero image occupies the left 60%, glassmorphism calendar on the right 40% |
| **Day Range Selector** | Click a date to start; click again to set end. Visual states: selected (violet/blue glow), in-range (translucent sweep), preview (hover before commit) |
| **Integrated Notes** | Per-date and per-range textarea, persisted in `localStorage`. Auto-focuses on selection. Shows character count. Dismiss with ✕. |
| **Fully Responsive** | Stacks vertically on mobile (hero as banner → calendar full-width → notes below). Side-by-side on desktop. |

### Creative Extras

- **Animated Gradient Background** — Multi-radial gradient slowly shifts through deep purple/indigo/black on an 18s keyframe loop
- **Noise Texture Overlay** — Subtle SVG `feTurbulence` filter for organic depth
- **Ambient Orbs** — 3 floating radial glow spheres with independent drift paths (Framer Motion)
- **Parallax Hero Image** — Image tracks mouse position via `useMotionValue` + `useSpring` with inertia-weighted smoothing (`stiffness: 35, damping: 20`)
- **Staggered Grid Entrance** — Day cells animate in with `delay: index * 0.012` for a sequential reveal
- **Click Ripple** — Each date click spawns an expanding pulse ring that fades out
- **Month Transition** — Blur + horizontal slide via `AnimatePresence` with `filter: "blur(6px)"` keyframes
- **Gradient Typography** — Month title in Poppins Black with white→lavender→blue gradient clip
- **Premium Badge** — Glassmorphism pill badge in the hero top-left
- **Today Indicator** — Cyan border ring + glowing dot underneath the date number

---

## 🏗 Architecture & Design Decisions

### Component Structure

```
src/
├── app/
│   ├── page.tsx          # Main calendar page — all-in-one, self-contained
│   ├── layout.tsx        # Root layout with Poppins + Inter from next/font
│   └── globals.css       # Animated background, glass utilities, keyframes
├── components/           # (Legacy components — not used in main page)
│   ├── CalendarLayout.tsx
│   ├── CalendarGrid.tsx
│   ├── DayCell.tsx
│   ├── Header.tsx
│   ├── HeroImage.tsx
│   └── NotesPanel.tsx
├── hooks/
│   ├── useCalendarRange.ts   # Range selection state + note management
│   ├── useCalendarEvents.ts  # Event tracking hook
│   └── useLocalStorage.ts    # SSR-safe localStorage hook
└── utils/
    └── dateUtils.ts          # date-fns wrappers (getCalendarDays, format, etc.)
```

### Key Design Choices

**Why a single `page.tsx` over split components?**  
The challenge is scoped to a single interactive component. To eliminate import friction and show the full picture end-to-end, all rendering logic lives in `page.tsx`. The `components/` folder retains the initial architecture for reference.

**Why no backend?**  
Per the challenge spec: strictly frontend. All note persistence uses `localStorage` via an SSR-safe `useLocalStorage` hook that initializes on the client (`useEffect`).

**Why Framer Motion over CSS transitions?**  
Framer Motion gives spring-physics motion (not just easing), proper `AnimatePresence` for unmount animations, and `whileHover`/`whileTap` shortcuts that dramatically reduce boilerplate.

---

## 🧰 Tech Stack

| Layer | Library/Tool |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 + inline styles |
| Animation | Framer Motion 12 |
| Date Utilities | date-fns 4 |
| Icons | lucide-react |
| Fonts | Poppins + Inter (next/font/google) |
| State | React `useState` + `useEffect` (no external store needed) |
| Persistence | `localStorage` (SSR-safe hook) |

---

## 🚀 Running Locally

**Prerequisites:** Node.js 18+ and npm

```bash
# 1. Clone the repo
git clone https://github.com/PRIYANSHI-eng/Caligo.git
cd Caligo

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> The app uses Next.js webpack mode (`next dev --webpack`) for compatibility.

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for automatic deployments on push.

---

## 🖱 How to Use

1. **Select a date** — Click any day cell on the right panel. It highlights with a violet glow.
2. **Select a range** — Click a second date. All days in between fill with a translucent sweep.
3. **Hover preview** — Before clicking the second date, hover to preview the range.
4. **Take notes** — The Notes panel slides up automatically. Type anything — it saves to `localStorage` per date/range key.
5. **Dismiss selection** — Click the ✕ in the Notes panel header to clear.
6. **Navigate months** — Use the `‹` / `›` buttons (with blur + slide animation).

---

## 📱 Responsive Behaviour

| Breakpoint | Layout |
|---|---|
| Mobile (`< lg`) | Hero image as top banner → full-width calendar → notes below |
| Desktop (`lg+`) | 60% hero left panel + 40% glassmorphism calendar + notes right panel |

---

## 🎨 Design System

### Color Palette
- **Background**: `#060612` base + animated radial gradients (purple/blue/indigo)
- **Glass panels**: `rgba(255,255,255,0.04)` + `backdrop-filter: blur(40px) saturate(180%)`
- **Selected**: `linear-gradient(135deg, #7c3aed → #3b82f6)` with glow shadow
- **Range fill**: `rgba(124,58,237,0.18)` translucent
- **Today**: `rgba(34,211,238)` cyan ring + dot
- **Text gradient**: White → lavender (`#c4b5fd`) → sky (`#93c5fd`)

### Typography
- **Headings**: Poppins (Black 900) — month title
- **Body/UI**: Inter (Regular/Medium) — weekday labels, notes, badges

---

## 📋 Project Checklist (Challenge Requirements)

- [x] Wall Calendar Aesthetic (hero image + date grid)
- [x] Day Range Selector (start, end, in-between states)
- [x] Integrated Notes Section (per-date/range, persistent)
- [x] Desktop responsive layout (side-by-side 60/40)
- [x] Mobile responsive layout (stacked vertical)
- [x] Hover preview for range selection
- [x] Today's date highlighted
- [x] Smooth animations (Framer Motion)
- [x] localStorage persistence (no backend)
- [x] Clean code architecture
- [x] Premium UI / extra creative polish

---

## 📁 Branch Structure

| Branch | Purpose |
|---|---|
| `main` | Initial scaffold |
| `feature/immersive-redesign` | Full premium redesign (active submission) |

---

*Built with ❤️ for the Frontend Engineering Challenge.*
