# Pre-Launch QA Checklist

Run through every item before delivering a site. Mark each pass/fail and fix any failures.

## Content Integrity
- [ ] Business name is consistent across all pages (nav, footer, title tags)
- [ ] Phone number is consistent and formatted the same everywhere
- [ ] Email address is consistent across all pages
- [ ] Physical address is consistent (if applicable)
- [ ] No placeholder text remaining ("Lorem ipsum", "Your Name Here", "Coming Soon" unless intentional)
- [ ] All services/products listed match what the client provided
- [ ] Hours of operation are accurate and consistent
- [ ] Copyright year is current or uses dynamic `data-year`

## Technical / HTML
- [ ] All HTML pages have proper `<!DOCTYPE html>` declaration
- [ ] `<html lang="en">` attribute set
- [ ] `<meta charset="UTF-8">` present
- [ ] `<meta name="viewport">` present
- [ ] All tags properly closed and nested
- [ ] Semantic elements used: `<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`
- [ ] No duplicate IDs on any page
- [ ] All internal links work (no broken `href` values)
- [ ] All external links open in new tab (`target="_blank"` with `rel="noopener noreferrer"`)

## Images
- [ ] All images have descriptive `alt` attributes
- [ ] All images load correctly (src paths resolve)
- [ ] Images have `width` and `height` attributes
- [ ] Below-fold images use `loading="lazy"`
- [ ] No oversized images (suggest optimization if > 500KB)

## Forms
- [ ] Contact form has correct `action` URL (Formspree or Netlify)
- [ ] All required fields have `required` attribute
- [ ] Form labels are associated with inputs via `for`/`id`
- [ ] Client-side validation works (try submitting empty form)
- [ ] Email field validates email format
- [ ] Success/error messages display correctly
- [ ] Form resets after successful submission

## Navigation
- [ ] All nav links work on every page
- [ ] Current page has active state in nav
- [ ] Mobile hamburger menu opens and closes
- [ ] Menu closes on link click (mobile)
- [ ] Menu closes on ESC key (mobile)
- [ ] Menu closes on overlay click (mobile)
- [ ] Nav gets background on scroll

## SEO
- [ ] Unique `<title>` on each page (includes business name)
- [ ] `<meta name="description">` on each page (unique, 150-160 chars)
- [ ] Open Graph tags: `og:title`, `og:description`, `og:type`, `og:url`
- [ ] JSON-LD schema markup present (LocalBusiness, Service, etc.)
- [ ] `robots.txt` present and allows crawling
- [ ] `sitemap.xml` present with all pages listed
- [ ] Phone numbers use `tel:` links
- [ ] Email addresses use `mailto:` links

## Responsive / Mobile
- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1.0">` present
- [ ] No horizontal scroll at 375px width
- [ ] Text is readable without zooming on mobile
- [ ] Buttons and links have adequate tap targets (minimum 44x44px)
- [ ] Images scale properly and don't overflow
- [ ] Pricing cards stack properly on mobile
- [ ] Footer columns stack on mobile

## Accessibility
- [ ] Skip-to-content link present and works
- [ ] Color contrast passes WCAG AA (4.5:1 for text, 3:1 for large text)
- [ ] All interactive elements are keyboard-accessible
- [ ] Focus states are visible on all interactive elements
- [ ] ARIA labels on icon-only buttons (hamburger, back-to-top)
- [ ] Form inputs have associated labels
- [ ] `aria-expanded` toggles on mobile menu button

## Performance
- [ ] No unused CSS or JS files loaded
- [ ] Only Google Fonts CDN as external dependency
- [ ] CSS loaded in `<head>`, JS loaded before `</body>`
- [ ] No render-blocking resources
- [ ] Total page weight reasonable (< 1MB ideally)

## Deployment Files
- [ ] `netlify.toml` present with security headers
- [ ] `_headers` file present (Cloudflare Pages)
- [ ] No sensitive data in any file (API keys, passwords)
- [ ] `.gitignore` appropriate for the project
