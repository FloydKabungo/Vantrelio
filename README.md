# Vantrelio — public landing page

The first public landing page design for Vantrelio, a product by NextGen Creatives. The design follows the approved white-and-purple concept. It is an original, responsive HTML/CSS/JavaScript frontend.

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
- `assets/brand-scene.png` — original approved design concept. Its laptop and clipboard artwork are displayed using CSS crops; headings and the rest of the landing page are actual HTML, not a screenshot.
- `assets/vantrelio-logo.svg` — selected Growth logo, recreated as a scalable vector mark for the header, footer and preview dialogues.
- `assets/favicon.svg` — matching browser tab favicon.

The original dashboard artwork is unchanged; its illustrated old V will be updated when replacing the concept art with final product imagery.

## Working interactions

- Home, Features, Pricing, For Businesses and Support navigate to page sections.
- Mobile navigation expands and collapses.
- See how it works and the five workflow cards open an interactive walkthrough.
- Get started and Start free trial open a clearly labelled registration preview.
- Log in opens a preview notice.
- Support FAQs expand and collapse.

## Development status

This delivery is the **frontend only**. The signup preview does not transmit or store form values, create accounts, bill users, or start a live trial. The R149/month plan and 14-day trial are proposed product terms. The app dashboard shown in the artwork is a design concept, not a live dashboard.

The next stage is to migrate/reuse the HTML and design styles in the planned React/TypeScript app, add Firebase authentication and a database, and integrate subscription billing. Complete trademark clearance before finalising public branding.

The CSS variables at the top of `styles.css` define the colour palette.
