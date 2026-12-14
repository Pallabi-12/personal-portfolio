# Pallabi Prasad — Personal Portfolio

A single-page personal portfolio website for **Pallabi Prasad**, a BCA student and
aspiring web developer. It showcases her about-me story, education journey, and
skills, with a contact section for recruiters and collaborators.

## Technologies Used

- **React 18** (JavaScript JSX — no TypeScript)
- **Vite** — development server and production build tool
- **Plain CSS** — one external stylesheet per component plus a global stylesheet
  (no CSS framework; Tailwind was intentionally not used)
- **lucide-react** — icon library

## Project Structure

```
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.ts              # Vite configuration
└── src/
    ├── main.jsx                # React entry point (mounts <App />)
    ├── index.css               # Global styles (dark theme, sections, buttons)
    ├── App.jsx                 # Root component — composes all sections
    ├── App.css                 # App shell styles
    └── components/
        ├── Navbar.jsx/.css     # Fixed navigation bar with mobile menu
        ├── Hero.jsx/.css       # Home section with monogram and call-to-action
        ├── About.jsx/.css      # About me cards
        ├── Education.jsx/.css  # Numbered education timeline cards
        ├── Skills.jsx/.css     # Skill chips grid
        ├── Contact.jsx/.css    # Contact card with email link
        └── Footer.jsx/.css     # Footer with name and copyright
```

## Components (7 reusable React components)

| # | Component | Purpose |
|---|-----------|---------|
| 1 | `Navbar`  | Fixed frosted-glass navigation bar with anchor links; collapses to a hamburger menu on mobile |
| 2 | `Hero`    | Full-screen home section with intro, gradient name, and glowing "PP" monogram |
| 3 | `About`   | Two about-me cards describing background and goals |
| 4 | `Education` | Numbered cards for BCA (pursuing), Class XII (2023) and Class X (2021) |
| 5 | `Skills`  | Responsive chips for HTML, CSS, JavaScript, React, Python, C, MySQL, R |
| 6 | `Contact` | Contact card with email `pallabiprasad80@gmail.com` and a "Send Email" button |
| 7 | `Footer`  | Footer with name, credit line, and copyright |

## Design

- **Theme:** dark slate background with emerald-green accent color
- **Typography:** system font stack with clear heading hierarchy
- **Layout:** card-based sections, consistent spacing, hover states and subtle
  transitions throughout
- **Responsive:** mobile-first CSS with breakpoints at 640 px (sm), 768 px (md)
  and 1024 px (lg) for phones, tablets and desktops
- **Navigation:** smooth scrolling to page anchors (`#home`, `#about`,
  `#education`, `#skills`, `#contact`)

## How to Run

Prerequisite: [Node.js](https://nodejs.org) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (opens on http://localhost:5173)
npm run dev

# 3. Build the production version (output in dist/)
npm run build

# 4. Preview the production build locally
npm run preview
```

## Contact

- Email: [pallabiprasad80@gmail.com](mailto:pallabiprasad80@gmail.com)
