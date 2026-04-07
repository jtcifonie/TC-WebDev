# Venues & Events --- Intake Questions

## Priority: Must-Have (cannot build without these)

1. **Venue name** -> `business.name`
   "What is the name of your venue?"

2. **What you offer** -> `business.tagline`, `pages.home.hero`
   "In one sentence, describe your venue and the types of events you host."

3. **Spaces available** -> `spaces[]`
   "List each space or room available for booking. For each one, include the name, a short description, and approximate capacity (seated and standing)."

4. **Event types hosted** -> `business.eventTypesHosted`
   "What types of events do you host? (e.g., weddings, corporate events, birthday parties, classes, meetings, performances)"

5. **Phone number** -> `business.phone`
   "What's the best phone number for inquiries and bookings?"

6. **Email** -> `business.email`
   "What email should the contact form send to?"

7. **Location** -> `business.address`, `pages.contact.mapEmbed`
   "What is your full street address?"

## Priority: Should-Have (build is better with these)

8. **Pricing / packages** -> `pages.pricing.packages`
   "What are your rental packages? Include pricing, duration, and what's included with each package."

9. **Add-on services** -> `pages.pricing.addOns`
   "Do you offer add-ons like catering, A/V equipment, event coordination, decor, or bar service? List them with pricing."

10. **Room dimensions and capacity** -> `spaces[].dimensions`, `spaces[].capacity*`
    "For each space, what are the dimensions (square footage, ceiling height) and capacity for different layouts (seated, standing, theater, banquet)?"

11. **Amenities** -> `amenities[]`, `pages.spaces.amenitiesList`
    "What amenities are included? (e.g., WiFi, parking, kitchen, A/V, stage, dance floor, outdoor area, bridal suite, locker rooms, changing rooms)"

12. **Testimonials** -> `pages.home.testimonials`
    "Do you have testimonials or reviews from past clients? Include the person's name, event type, and their quote."

13. **Hours of operation** -> `business.hours`, `pages.contact.hours`
    "What are your office hours for inquiries? What are your latest event-end times?"

14. **Photos** -> `pages.gallery.galleryGrid`
    "Do you have photos of your spaces set up for events? We need at least 6-10 high-quality images. Group them by space or event type if possible."

## Priority: Nice-to-Have (can fill in later)

15. **Virtual tour** -> `business.virtualTourUrl`, `pages.gallery.virtualTour`
    "Do you have a virtual tour (Matterport, 360-degree tour, or video walkthrough)? Share the URL."

16. **Availability calendar** -> `business.availabilityCalendarUrl`
    "Do you have an online calendar or booking system that shows availability? Share the link."

17. **Floor plans** -> `spaces[].floorPlanUrl`
    "Do you have floor plans or layout diagrams for your spaces?"

18. **Logo** -> `brand.logoUrl`
    "Do you have a logo file? (SVG or PNG preferred)"

19. **Color preferences** -> `brand.primaryColor`, `brand.secondaryColor`
    "Do you have brand colors, or is there a color palette you prefer? Any colors to avoid?"

20. **Social media links** -> `seo.socialLinks`
    "What social media profiles does your venue have? (Instagram and Pinterest are especially valuable for venues)"

21. **Frequently asked questions** -> `pages.pricing.faq`
    "What questions do prospective clients ask most often? (e.g., parking, noise restrictions, vendor policies, cancellation terms)"

22. **Year established** -> `business.yearEstablished`
    "What year did your venue open?"

## Design Direction (ask after content questions)

23. **Tone / vibe**
    "Which of these best describes the feel you want your site to convey?"
    - Romantic & elegant
    - Modern & minimal
    - Warm & rustic
    - Energetic & vibrant
    - Industrial & edgy

24. **Design examples**
    "Any venue websites (or any websites at all) whose design you admire? Share URLs."

25. **Photography style**
    "What kind of photography represents your venue best --- bright and airy, moody and dramatic, warm and candlelit, or clean and editorial?"
