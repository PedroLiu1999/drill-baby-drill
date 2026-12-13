# Pure Static HTML/CSS/JS With No Build Step

We are building the site as a single-page static HTML document with hand-written CSS and minimal vanilla JavaScript, with no framework, bundler, or server runtime. This preserves the authentic Web 1.0 "View Source" ethos, keeps hosting portable across any static host (GitHub Pages, Netlify, Vercel, Neocities), and eliminates dependency maintenance for a small local handyman site.

## Considered Options

- **Next.js / Astro**: Would give us server routes for form handling and component templating, but adds a Node build pipeline, dependency churn, and hosting constraints unnecessary for a single-page brochure with an intake form.
- **Multi-page static HTML**: Authentic 90s page loads, but without a build step it forces duplicating the header, navigation sidebar, and footer across every HTML file.

## Consequences

- Job Request form submissions use a configurable static form endpoint (e.g., Formspree or Web3Forms) with a `mailto:` fallback rather than a custom backend route.
- Editable business details (Crew names, phone, postcode area, services, guide prices, past jobs, guestbook entries) live in one plain JavaScript config file so updates happen in a single place.
- Visual assets (icons, badges, placeholder job cards) are self-contained inline SVG/CSS rather than external image links that can rot.
