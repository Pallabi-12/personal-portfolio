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
- Styling via external CSS files (one per component plus shared global stylesheet); Tailwind removed to meet the "not Tailwind-only" requirement — see `.bolt/prompt` for standing global instructions.
- Contact email everywhere is pallabiprasad80@gmail.com; Send Email button opens Gmail web compose (`mail.google.com/mail/?view=cm`) in a new tab with "Portfolio Enquiry" subject — chosen over `mailto:` so it opens Gmail instead of the default mail app; raw address still displayed for non-Gmail users.
- Page title: "Pallabi Prasad | Portfolio".
- README.md at project root covers overview, technologies, component list, design notes, and run instructions.
- Build and lint verified passing; all navbar links point to existing section anchors.
- User directive: preserve existing content/design; make only changes needed to satisfy the assignment.
- GitHub Pages deployment added: `.github/workflows/deploy.yml` (Node.js 20, npm ci, build, official Pages actions, triggers on push to `main`); Vite config sets `base: '/personal-portfolio/'` for the repo subpath — verified in built asset paths.
- Project is not connected to a git repo in the workspace; commit/push to `Pallabi-12/personal-portfolio` must be done by the user. Repo Settings → Pages must be set to "GitHub Actions" source; live URL will be `https://pallabi-12.github.io/personal-portfolio/`.

## Open questions & assumptions

- Mobile menu and hover effects not visually verified — user should confirm in preview.
- Hero monogram "PP" may later be replaced with a photo or illustration.
- Skills reflect coursework (HTML, CSS, JavaScript, React, Python, C, MySQL, R); may need updating.
- No social links, projects section, or résumé download yet — possible future additions.
- Gmail-only compose link may not suit all visitors; could switch to a form or mailto fallback if requested.
- Deployment untested until the user pushes and enables Pages; confirm the site renders correctly at the GitHub Pages URL afterward.