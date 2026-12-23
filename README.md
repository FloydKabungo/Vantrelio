# Vantrelio — public landing page

The first public landing page design for Vantrelio, a product by NextGen Creatives. The design follows the approved white-and-purple concept and now includes an original animated product preview. It is an original, responsive HTML/CSS/JavaScript frontend.

## Open it in VS Code

1. Extract the ZIP file.
2. Open the **Vantrelio** folder in VS Code (File → Open Folder).
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Optional: in a terminal opened inside this folder, run `python -m http.server 8000` and visit `http://localhost:8000`.

No npm installation, build step, accounts or external libraries are required.

## Files

- `index.html` — landing page markup, reusable icons, modal templates and navigation.
- `styles.css` — white/purple theme, layouts, responsive breakpoints and accessibility styles.
- `script.js` — mobile navigation, workflow demonstration and preview dialogues.
- `assets/brand-scene.png` — original approved design concept. Its clipboard artwork is displayed using a CSS crop; the hero now uses a separate animated MP4.
- `assets/vantrelio-logo.svg` — selected Growth logo, recreated as a scalable vector mark for the header, footer and preview dialogues.
- `assets/favicon.svg` — matching browser tab favicon.
- `assets/hero-video.mp4` — original 16-second, silent, looping Vantrelio product animation.
- `assets/hero-poster.jpg` — still-image fallback for the video before loading or if paused by reduced-motion preferences.

The product tour features the selected Growth logo and illustrative dashboard, clients, invoice and money screens. It is a conceptual animation, not a recording of a connected application.

## Working interactions

- Home, Features, Pricing, For Businesses and Support navigate to page sections.
- Mobile navigation expands and collapses.
- The hero video automatically plays silently and loops unless reduced motion is enabled. The small pause/play button lets visitors control it.
- See how it works and the five workflow cards open an interactive walkthrough.
- Get started and Start free trial open a clearly labelled registration preview.
- Log in opens a preview notice.
- Support FAQs expand and collapse.

## Development status

This delivery is the **frontend only**. The signup preview does not transmit or store form values, create accounts, bill users, or start a live trial. The R149/month plan and 14-day trial are proposed product terms. The app screens shown in the video are design concepts with fictional sample data, not live dashboards.

The next stage is to migrate/reuse the HTML and design styles in the planned React/TypeScript app, add Firebase authentication and a database, and integrate subscription billing. Complete trademark clearance before finalising public branding.

The CSS variables at the top of `styles.css` define the colour palette.
