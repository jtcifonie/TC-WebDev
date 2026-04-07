# New Client Setup Template

## Quick Start

To start a new client project:

1. Create the client directory:
   ```
   mkdir -p clients/{client-slug}/{css,js,img}
   ```

2. Select the appropriate kit and copy the content schema:
   ```
   cp toolkit/kits/{kit-id}/content-schema.json clients/{client-slug}/content.json
   ```

3. Follow either:
   - `toolkit/workflows/new-client.md` (blank slate)
   - `toolkit/workflows/rebuild-existing.md` (has existing site)

## Client Folder Checklist

After build, the client folder should contain:

```
clients/{client-slug}/
├── content.json          ✓ Populated from intake
├── index.html            ✓ Home page
├── {page-2}.html         ✓ Services/Menu/Products/Spaces
├── about.html            ✓ About page
├── {page-4}.html         ✓ Gallery/Portfolio/Reviews/Pricing
├── contact.html          ✓ Contact page
├── css/style.css         ✓ All styles
├── js/main.js            ✓ All scripts
├── img/                  ✓ Client images
├── robots.txt            ✓ SEO
├── sitemap.xml           ✓ SEO
├── netlify.toml          ✓ Netlify deploy config
└── _headers              ✓ Cloudflare Pages headers
```

## Deploying to Client Repo

After build and QA:

```bash
cd clients/{client-slug}
gh repo create {client-slug} --private --source=. --push
```

Then connect to Netlify or Cloudflare Pages per `toolkit/workflows/deployment.md`.
