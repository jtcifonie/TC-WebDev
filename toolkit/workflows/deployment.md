# Deployment Guide

## Option A: Netlify

### First-time setup
1. Create a new GitHub repo for the client: `gh repo create {client-slug} --private`
2. Push the client folder contents to the repo
3. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project"
4. Connect to the GitHub repo
5. Build settings:
   - **Build command**: (leave empty — static site, no build needed)
   - **Publish directory**: `.`
6. Deploy

### Custom domain
1. In Netlify: Site settings → Domain management → Add custom domain
2. Update DNS:
   - If using Netlify DNS: Change nameservers at registrar
   - If using external DNS: Add CNAME record pointing to `{site-name}.netlify.app`
3. SSL is automatic once DNS propagates

### After deploy
- Update `sitemap.xml` with real domain
- Update canonical URLs if hardcoded
- Update JSON-LD schema `url` field
- Test form submission with real Formspree endpoint

## Option B: Cloudflare Pages

### First-time setup
1. Create a new GitHub repo for the client: `gh repo create {client-slug} --private`
2. Push the client folder contents to the repo
3. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Pages → "Create a project" → "Connect to Git"
4. Select the GitHub repo
5. Build settings:
   - **Framework preset**: None
   - **Build command**: (leave empty)
   - **Build output directory**: `.`
6. Deploy

### Custom domain
1. In Cloudflare Pages: Custom domains → "Set up a custom domain"
2. If domain is already on Cloudflare: Automatic DNS setup
3. If domain is elsewhere: Add CNAME record pointing to `{project-name}.pages.dev`
4. SSL is automatic

### After deploy
- Same post-deploy steps as Netlify above

## Form Setup (Formspree)

1. Go to [formspree.io](https://formspree.io) → Create account (free tier: 50 submissions/month)
2. Create a new form → Copy the form endpoint URL
3. Update the `action` attribute in `contact.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_REAL_ID" method="POST" data-form>
   ```
4. Test submission after deploy

## Form Setup (Netlify Forms — alternative)

If using Netlify hosting, you can use Netlify Forms instead of Formspree:
1. Add `netlify` attribute to the form tag:
   ```html
   <form name="contact" method="POST" data-netlify="true" data-form>
   ```
2. Remove the `action` attribute
3. Forms are captured automatically in Netlify dashboard
4. Free tier: 100 submissions/month

## DNS Migration Checklist

When moving a client from an old host to ours:
1. Document current DNS records before making changes
2. Lower TTL to 300 (5 min) 24-48 hours before migration
3. Update DNS records to point to new host
4. Verify site loads on new host
5. Test all forms, links, and functionality
6. Monitor for 48 hours (DNS propagation)
7. Cancel old hosting after confirming everything works
8. Raise TTL back to 3600 (1 hour) or higher
