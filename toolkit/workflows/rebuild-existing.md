# Rebuild Existing Site Workflow

Follow this workflow when a client has an existing website that needs to be rebuilt.

## Phase 1: Research & Scrape

1. Get the existing site URL from Todd
2. **Scrape every page** using WebFetch:
   - Business name and tagline
   - All body text (about, service descriptions, etc.)
   - NAP info (name, address, phone) — check footer, contact page, about page
   - Hours of operation
   - Service/product/menu listings with descriptions and prices
   - Team member info (names, roles, bios)
   - Testimonial/review text
   - Image URLs and alt text (note which images are usable)
   - Social media links
   - Meta titles and descriptions from each page
   - Copyright year (indicates how old the site is)
3. **Research the current hosting**:
   - Check for platform indicators: "Powered by WordPress", "Wix", "Squarespace", etc.
   - Look at page source for CMS signatures
   - Note the domain registrar if visible
   - Estimate what they're likely paying (Wix ~$16-45/mo, Squarespace ~$16-49/mo, WordPress hosting ~$10-30/mo)
4. **Check Google Business Profile** (if Todd provides access):
   - Business hours
   - Photos
   - Reviews
   - Categories

## Phase 2: Analysis

1. **Select the best kit** based on business type
2. **Map scraped content** to `content-schema.json` fields:
   - Fill in every field you have data for
   - Mark fields that are missing or need updating
3. **Assess content quality**:
   - Is the copy well-written or does it need rewriting?
   - Are images high quality and usable?
   - Is the NAP info consistent across pages?
   - Is there outdated info (old hours, discontinued services, etc.)?
4. **Document findings** in a summary for Todd:
   - Current platform and estimated cost
   - What content is reusable
   - What's missing or needs updating
   - Recommended kit and design direction

## Phase 3: Guided Fill-in

1. Present the scrape summary to Todd
2. Ask only about **gaps** — don't re-ask for info you already have
3. Key questions for rebuild clients:
   - "Here's what I found. Is this all still accurate?"
   - "These services/items weren't on your current site. Anything to add?"
   - "Your current site uses [colors]. Want to keep these or go in a new direction?"
   - "I found these images. Want to reuse them, or do you have better ones?"
   - "Your current site is missing [X]. Want me to include it?"
4. Ask about design direction:
   - Keep the general look but modernize?
   - Fresh start with new design?
   - Any specific things they like or dislike about current site?

## Phase 4: Build

Follow steps 1-6 from `new-client.md` Phase 3.

**Additional rebuild considerations:**
- Preserve any existing URL structure where possible (for SEO continuity)
- Keep meta descriptions that are already good
- Maintain existing testimonials and reviews
- If the old site ranks for keywords, preserve that content

## Phase 5: QA

Follow `qa-checklist.md` with extra attention to:
- [ ] All content from old site is accounted for (nothing lost in transition)
- [ ] NAP info matches old site (unless intentionally updated)
- [ ] If old site had Google ranking, content keywords are preserved

## Phase 6: Delivery

Same as `new-client.md` Phase 5, plus:
- Provide comparison: old site problems vs. new site improvements
- Note the cost savings (old hosting cost vs. our maintenance plan)
- Recommend DNS migration steps if changing hosting
