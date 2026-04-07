# CLAUDE.md — TC-WebDev Agency Toolkit

## What This Is
AI-native web agency toolkit. We build static HTML/CSS/vanilla JS websites for local small businesses. Claude Code is the build engine — minimal human input, maximum output.

## Repository Structure
```
TC-WebDev/
├── toolkit/                    # Reusable agency foundations
│   ├── shared/css/             # Base CSS library (reset, grid, typography, components)
│   ├── shared/js/              # Base JS library (nav, forms, gallery, scroll)
│   ├── kits/                   # 6 business kit definitions
│   ├── workflows/              # Agent playbooks (intake, rebuild, QA, deploy)
│   └── seo/                    # JSON-LD templates, robots.txt, sitemap templates
├── clients/                    # Client sites (agency site lives here too)
│   └── {client-slug}/          # Self-contained deployable site
└── docs/                       # Internal agency docs
```

## Tech Constraints
- **HTML/CSS/vanilla JS only.** No frameworks, no React, no build tools.
- **No external dependencies** except Google Fonts CDN.
- **No `!important`.** No inline styles. CSS custom properties for theming.
- **Semantic HTML**: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`.
- **Mobile-first.** All styles start at mobile, scale up with `min-width` media queries.

## How Client Sites Work
Each client folder is **fully self-contained** — push it to any static host and it works. No symlinks, no shared runtime paths. During build, the agent uses `toolkit/shared/` as a source library and incorporates patterns into the client's own CSS/JS.

### Client Folder Structure
```
clients/{client-slug}/
├── content.json        # All site content — source of truth
├── index.html          # Home page
├── services.html       # (or menu.html, products.html, etc.)
├── about.html
├── gallery.html        # (or portfolio.html, reviews.html, etc.)
├── contact.html
├── css/style.css       # All styles (shared patterns + client custom)
├── js/main.js          # All scripts (shared patterns + client custom)
├── img/                # Client images
├── robots.txt
├── sitemap.xml
├── netlify.toml        # Netlify deploy config
└── _headers            # Cloudflare Pages headers
```

## Building a Client Site

### From Scratch (New Client)
1. Read `toolkit/workflows/new-client.md` and follow it
2. Ask guided intake questions from the selected kit's `intake-questions.md`
3. Create `clients/{client-slug}/`
4. Populate `content.json` from the kit's `content-schema.json`
5. Build `css/style.css` — incorporate shared CSS, customize colors/fonts
6. Build `js/main.js` — incorporate shared JS behaviors
7. Build all 5 HTML pages per `kit.json` section definitions
8. Add SEO: JSON-LD, robots.txt, sitemap.xml, meta tags, OG tags
9. Run QA checklist (`toolkit/workflows/qa-checklist.md`)
10. Ask for any missing content/assets

### From Existing Site (Rebuild)
1. Read `toolkit/workflows/rebuild-existing.md` and follow it
2. Scrape the existing site for all content
3. Research hosting platform and costs
4. Map scraped content to the appropriate kit's content schema
5. Ask guided questions for gaps and design direction
6. Proceed with build steps 3-10 above

## Design Rules
- **Max content width**: 1280px with auto margins
- **Every page must have**: nav, hero/header section, main content, footer
- **Accessibility**: alt text on all images, ARIA labels on interactive elements, sufficient contrast (WCAG AA), keyboard navigable, skip-to-content link
- **Forms**: All forms submit via Formspree or Netlify Forms. Always validate client-side before submit.
- **Images**: Always include `width`/`height` attributes. Use `loading="lazy"` on below-fold images.
- **IDs for JS hooks, classes for styling.** Never style by ID.
- **CSS custom properties** for all theme colors and spacing. Defined in `:root` at top of style.css.

## Content.json Is the Source of Truth
Every piece of text, image path, color value, and metadata comes from `content.json`. The agent reads this file to build pages. **If content is missing, ask — never invent.** Placeholder text like "Lorem ipsum" is never acceptable in a deliverable build.

## Kit Types
| Kit | ID | Pages |
|---|---|---|
| Trades & Services | `trades-services` | Home, Services, About, Gallery, Contact |
| Appointments | `appointments` | Home, Services, Booking, Reviews, Contact |
| Food & Beverage | `food-beverage` | Home, Menu, About, Gallery, Contact |
| Retail & Shop | `retail-shop` | Home, Products, About, Gallery, Contact |
| Venues & Events | `venues-events` | Home, Spaces, Gallery, Pricing, Contact |
| Professional | `professional` | Home, Services, About, Portfolio, Contact |

## Deployment
Two supported targets. Each client folder includes config for both:
- **Netlify**: `netlify.toml` with `publish = "."`
- **Cloudflare Pages**: `_headers` file for caching/security headers

Deploy by pushing the client folder to its own GitHub repo → connect to hosting platform → auto-deploy on push.

## QA Requirements
Every build must pass `toolkit/workflows/qa-checklist.md` before delivery. Non-negotiable items:
- NAP (name/address/phone) consistent across all pages
- All internal links work
- Contact form submits correctly
- Mobile nav works
- No placeholder text remaining
- JSON-LD schema markup present
- Favicon present
