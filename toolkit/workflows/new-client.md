# New Client Build Workflow

Follow this workflow when building a site for a new client from scratch (no existing website).

## Phase 1: Intake

1. Ask the client's **business name** and **type of business**
2. Based on business type, select the appropriate kit from `toolkit/kits/`
3. Read that kit's `intake-questions.md`
4. Ask questions in priority order:
   - **Must-have** questions first (cannot build without these)
   - **Should-have** next (significantly improves the build)
   - **Nice-to-have** last (can be added later)
5. Ask about design direction:
   - Do they have existing brand colors or a logo?
   - Any competitor sites they admire?
   - Preferred vibe: modern & minimal, bold & energetic, warm & approachable, or sophisticated & premium?
6. Ask about photos:
   - Do they have professional photos?
   - Can they provide photos before build starts?
   - If no photos, plan for icon/pattern-based design with placeholders

## Phase 2: Content Assembly

1. Create `clients/{client-slug}/` directory
2. Copy `content-schema.json` from the selected kit as `content.json`
3. Populate all fields from intake answers
4. For missing **optional** fields, leave as empty strings
5. For missing **required** fields (business name, phone, email, services), stop and ask
6. Choose brand colors based on:
   - Client-provided colors (first choice)
   - Industry-appropriate defaults from kit's design guidelines
   - Client's stated vibe preference

## Phase 3: Build

1. Create `css/style.css`:
   - Import shared CSS patterns from `toolkit/shared/css/`
   - Add client-specific theme tokens (colors, fonts)
   - Add any kit-specific component styles
2. Create `js/main.js`:
   - Include nav, scroll animations, form handling, FAQ toggle, utils
   - Add any kit-specific behavior
3. Build each HTML page in this order:
   - `index.html` (Home) — always first
   - Service/product/menu page — the core offering page
   - About page
   - Gallery/portfolio/reviews page
   - `contact.html` — always last
4. Every page must include:
   - Full `<head>` with meta tags, OG tags, page-specific title
   - Skip-to-content link
   - Consistent nav with active state on current page
   - JSON-LD schema markup (from `toolkit/seo/schema-templates.json`)
   - Consistent footer with NAP info
   - Back-to-top button
5. Generate `robots.txt` and `sitemap.xml` (use placeholder domain if none provided)
6. Add `netlify.toml` and `_headers` for deployment

## Phase 4: QA

1. Run through every item in `toolkit/workflows/qa-checklist.md`
2. Fix any issues found
3. Report results — list what passed and what needs attention

## Phase 5: Delivery

1. List any missing content that should be filled in:
   - Placeholder text that needs real content
   - Missing images
   - Form endpoint (Formspree ID)
   - Domain name for sitemap/canonical URLs
2. Provide deployment instructions (reference `toolkit/workflows/deployment.md`)
