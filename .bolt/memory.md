# Project memory

## Product intent & audience

- Personal portfolio for Pallabi Prasad, BCA student and aspiring web developer; built to satisfy a college assignment spec.
- Single-page site with Navbar, Hero, About, Education, Skills, Contact, Footer; anchor-based navigation.
- Audience: recruiters, peers, and collaborators evaluating her skills.

## Brand personality & voice

- Personal, friendly, aspiring-professional tone; emphasizes learning journey and growth over proven experience.

## Visual design & UX direction

- Polished dark theme with emerald-green accent (highlighted spans, buttons, monogram glow) — user explicitly wants this preserved.
- Frosted-glass top navbar collapsing to a hamburger menu on mobile; glowing "PP" monogram circle in hero; uppercase small headings precede section titles.
- Card-based Education (numbered 01/02/03) and Skills grid with hover effects; smooth anchor scrolling; responsive at mobile/tablet/desktop breakpoints.
- "PP." logo branding; footer with name and copyright.

## Decisions, constraints & rationale

- Assignment-driven architecture: exactly 7 separate reusable JSX components, each in its own file under a components folder.
- JavaScript JSX only — TypeScript/TSX removed, ESLint config simplified accordingly.
- Styling via external CSS files (one stylesheet per component plus a shared global stylesheet); Tailwind was removed to meet the "not Tailwind-only" requirement — see `.bolt/prompt` for standing global instructions.
- Contact email everywhere is pallabiprasad80@gmail.com; Send Email button opens a message to it; no placeholder email remains.
- Page title: "Pallabi Prasad | Portfolio".
- README.md at project root covers project overview, technologies, component list, design notes, and run instructions.
- Build and lint verified passing; all navbar links confirmed to point to existing section anchors.
- User directive: preserve existing content/design; make only changes needed to satisfy the assignment.

## Open questions & assumptions

- Mobile menu and hover effects not visually verified — user should confirm in preview.
- Hero monogram "PP" may later be replaced with a photo or illustration.
- Skills reflect coursework (HTML, CSS, JavaScript, React, Python, C, MySQL, R); may need updating.
- No social links, projects section, or résumé download yet — possible future additions.