I need you to modify the EXISTING Nivara Land Ventures website in this Figma Make project.

This is a layout update to the existing Home page, NOT a request to generate a new website.

The current website is already working and contains the correct branding, navigation, pages, interactions and responsive behaviour.

Your job is to restructure ONLY the Home page according to the specifications below while preserving everything else.

==================================================
IMPORTANT — DO NOT BREAK THE EXISTING PROJECT
==================================================

This is an existing working project.

DO NOT rebuild the application from scratch.

DO NOT rewrite the entire Home page.

DO NOT rename existing components unnecessarily.

DO NOT change the existing routing.

DO NOT modify the About Us page.

DO NOT modify the Services page.

DO NOT modify the Contact page.

DO NOT modify the global navigation unless specifically required below.

DO NOT modify existing components that are used by other pages unless absolutely necessary.

DO NOT introduce unnecessary new dependencies.

DO NOT change working interactions that are unrelated to this Home page layout update.

Make the smallest reasonable code changes needed to achieve the requested layout.

After every structural change, ensure the application still renders correctly.

==================================================
OVERALL HOME PAGE STRUCTURE
==================================================

Reorganize the Home page into this exact structure:

1. NAVIGATION
2. LARGE HERO
3. STRATEGIC LAND SOLUTIONS
4. WHAT WE DO
5. LARGE CALL TO ACTION
6. FOOTER

There should be NO service-card grid on the Home page.

The six individual services already have their own dedicated Services page.

The Home page should introduce Nivara and create interest, while the Services page contains the detailed service information.

==================================================
1. NAVIGATION
==================================================

Keep the existing Nivara navigation.

Desktop:

LEFT:
Nivara logo

CENTER:
HOME
ABOUT US
SERVICES

RIGHT:
PARTNER WITH US →

Keep the existing visual styling.

Home should appear as the active page.

Keep the existing navigation interactions.

PARTNER WITH US should continue linking to Contact.

Do not redesign the navigation unnecessarily.

==================================================
2. HERO SECTION
==================================================

Create a large cinematic full-width hero section.

The hero should occupy approximately 75–90% of the first desktop viewport.

Use a premium architectural, commercial real-estate or modern city image.

The image should span the full width.

Use a subtle dark navy overlay to make the text readable.

Position the main content on the LEFT.

Use large editorial serif typography.

EYEBROW:

BUILDING TOMORROW,

MAIN HEADING:

TOGETHER.
STRATEGICALLY.

Make "STRATEGICALLY." use the Nivara gold accent.

SUPPORTING TEXT:

"Nivara partners in land, infrastructure and mobility to build enduring value and shape the future of real estate."

PRIMARY BUTTON:

EXPLORE OPPORTUNITIES →

SECONDARY BUTTON:

ABOUT NIVARA

Interactions:

EXPLORE OPPORTUNITIES → Services page

ABOUT NIVARA → About Us page

Keep the hero spacious and premium.

Do not overcrowd it.

==================================================
3. STRATEGIC LAND SOLUTIONS
==================================================

Immediately after the hero, create a large WARM CREAM section.

Use a strong editorial two-column layout.

LEFT SIDE:
Text.

RIGHT SIDE:
Large architectural/commercial property image.

Do NOT use three cards.

Do NOT use a small card grid.

The image should be a major visual element and occupy approximately 50% of the section width.

EYEBROW:

OUR APPROACH

HEADING:

STRATEGIC
LAND SOLUTIONS

SUPPORTING TEXT:

"We unlock the potential of land through insight, partnerships and execution—delivering long-term value across real estate and infrastructure."

CTA:

LEARN MORE →

LEARN MORE should link to the About Us page.

The section should have generous whitespace.

The image should be large, clean and rectangular.

The composition should feel editorial rather than like a standard website card layout.

==================================================
4. WHAT WE DO
==================================================

After the cream section, create a full-width DARK NAVY section.

Use another large two-column composition.

LEFT:
Large architectural / commercial / infrastructure image.

RIGHT:
Text content.

EYEBROW:

WHAT WE DO

HEADING:

END-TO-END SOLUTIONS
FOR LASTING IMPACT.

SUPPORTING TEXT:

"From land aggregation to mobility infrastructure, our partnerships and integrated capabilities drive sustainable growth."

CTA:

VIEW ALL SERVICES →

VIEW ALL SERVICES must link to the dedicated Services page.

This section should communicate what Nivara does without listing every service individually.

==================================================
5. REMOVE SERVICE CARDS FROM HOME
==================================================

IMPORTANT:

Remove the six individual service cards from the Home page.

Do NOT show these as cards on Home:

01 — LAND AGGREGATION
02 — LAND SUBLEASING
03 — JOINT VENTURES
04 — CONSTRUCTION
05 — EV CHARGING STATIONS
06 — BATTERY SWAPPING

These services must remain on the dedicated Services page.

DO NOT delete the services from the Services page.

DO NOT modify the Services page.

Only remove their duplicated card/grid presentation from Home.

The Home page should instead use the "WHAT WE DO" section above as the introduction to the Services page.

==================================================
6. CALL TO ACTION
==================================================

After the What We Do section, create a large WARM CREAM CTA section.

Use generous vertical whitespace.

Center the content.

EYEBROW:

GET IN TOUCH

HEADING:

HAVE LAND OR A BUSINESS OPPORTUNITY?

SUPPORTING TEXT:

"Let's build something great together."

BUTTON:

START A CONVERSATION →

START A CONVERSATION should link to Contact.

The CTA should be visually simple, spacious and premium.

Do not add unnecessary cards or extra content.

==================================================
7. FOOTER
==================================================

Keep the existing Nivara footer.

Dark navy background.

Include:

Nivara logo

Short company description

QUICK LINKS:
Home
About Us
Services
Partner With Us
Contact Us

SERVICES:
Land Aggregation
Land Subleasing
Joint Ventures
Construction
EV Charging Stations
Battery Swapping

CONTACT:
Use the existing verified contact information already in the project.

Do not invent contact information.

==================================================
8. VISUAL DIRECTION
==================================================

The Home page should feel:

PREMIUM
ARCHITECTURAL
CORPORATE
STRATEGIC
MINIMAL
SOPHISTICATED


Use:

Deep navy
Warm cream
Nivara gold
White
Charcoal

Use large editorial serif headings and clean sans-serif body text.

Use generous whitespace.

Use large architectural imagery.

Avoid:

- Excessive cards
- Generic real-estate templates
- House icons
- Bright gradients
- Excessive shadows
- Excessive rounded corners
- Repeated information
- Crowded sections
- Too many CTAs

The Home page should feel like a premium strategic land/infrastructure company rather than a residential property listing website.

==================================================
9. DESKTOP LAYOUT
==================================================

Desktop target:

1440px.

Use a 12-column grid.

Maximum inner content width:

approximately 1200–1280px.

Hero and major background sections can span the full viewport.

Inner content should remain within the central content container.

Maintain large horizontal and vertical spacing.

Do not allow the desktop layout to collapse into a narrow column.

==================================================
10. MOBILE LAYOUT
==================================================

Maintain a proper independent responsive mobile layout.

Target:

390px.

Do NOT simply shrink the desktop layout.

Do NOT use desktop coordinates for mobile.

Do NOT anchor mobile elements to the 1440px desktop frame.

Mobile should use:

- Single-column layout
- Stacked text and imagery
- Mobile typography
- Mobile spacing
- Hamburger navigation
- Responsive buttons
- Full-width imagery where appropriate

The visual hierarchy should remain the same while the layout adapts naturally to mobile.

DO NOT break or redesign the existing mobile navigation.

==================================================
11. EXISTING INTERACTIONS
==================================================

Preserve all existing working interactions.

Ensure:

HOME → Home

ABOUT US → About Us

SERVICES → Services

PARTNER WITH US → Contact

EXPLORE OPPORTUNITIES → Services

ABOUT NIVARA → About Us

LEARN MORE → About Us

VIEW ALL SERVICES → Services

START A CONVERSATION → Contact

Keep existing hover and scroll interactions unless they directly conflict with the new Home page structure.

Do not introduce unnecessary animations.

==================================================
12. COMPONENT SAFETY
==================================================

IMPORTANT:

Do NOT modify or recreate ServiceCardGrid.

Do NOT rename ServiceCardGrid.

Do NOT change its implementation unless it is genuinely required to remove the Home-page service-card grid.

If the Home page currently imports service-card components only for the six-card section being removed, remove only the unnecessary Home-page usage/import.

Do not delete the underlying service components because they are still required by the Services page.

Do not modify components used by the Services page.

The Services page must continue working exactly as before.

==================================================
13. CODE SAFETY
==================================================

Before finishing:

- Check for TypeScript errors.
- Check for React runtime errors.
- Check that Home renders.
- Check that About Us renders.
- Check that Services renders.
- Check that Contact renders.
- Check that navigation works.
- Check that no undefined components are introduced.
- Check that no imports are broken.
- Check that no components have been accidentally renamed.
- Check that no existing functionality has been removed.

Do not consider the task complete if the reasoning panel says the code is correct but the actual preview shows an error.

The actual preview must load successfully.

==================================================
14. FINAL HOME PAGE CHECK
==================================================

The final Home page should contain ONLY:

NAVIGATION

↓

LARGE CINEMATIC HERO

↓

STRATEGIC LAND SOLUTIONS
Text + large architectural image

↓

WHAT WE DO
Large architectural image + text

↓

LARGE CTA
"Have land or a business opportunity?"

↓

FOOTER

There must be NO six-card service grid on Home.

The detailed six services must remain exclusively on the Services page.

Do not modify the other three pages.

Make the changes carefully and preserve the existing working application.