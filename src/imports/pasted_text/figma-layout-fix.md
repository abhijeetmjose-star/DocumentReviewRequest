I want you to regenerate the current Nivara Land Ventures website while keeping the EXACT SAME visual design, branding, content, typography, colours, imagery, page structure and overall aesthetic.

The current website preview looks good and I do NOT want you to redesign it.

The problem is with the underlying layout structure when the generated website is copied from Figma Make into a normal Figma Design file.

When the design is copied into a regular Figma file, the entire website becomes extremely narrow and collapses horizontally into a small vertical column. The preview inside Figma Make looks correct, but the copied design does not maintain its desktop dimensions.

I need you to rebuild the layout structure so that the design remains visually identical but is much more stable and editable when transferred into a regular Figma Design file.

==================================================
CRITICAL DESKTOP REQUIREMENT
============================

The primary desktop design must be built around a fixed:

**1440px desktop frame**

The website must NOT collapse into a narrow column when copied into Figma Design.

Every major page section must have a proper desktop width.

Use:

Width: 1440px for the main desktop page/frame.

Major sections should use:

Width: Fill container

Do NOT allow the main website frame to become:

* Hug contents
* A tiny fixed width
* Content-sized width
* Percentage-based width that can collapse
* A narrow Auto Layout container

The desktop website must always maintain its intended horizontal layout.

==================================================
FRAME STRUCTURE
===============

Structure each page approximately like this:

PAGE
└── Desktop Frame — 1440px
├── Navbar
├── Hero
├── Section
├── Section
├── Services
├── CTA
└── Footer

Each major section should stretch across the full 1440px desktop frame.

Inside each section, create a separate content container.

Example:

SECTION
└── Content Container
├── Heading
├── Text
└── Content

The Content Container should have a maximum content width of approximately:

1200–1280px

while the outer section remains full width.

==================================================
AUTO LAYOUT
===========

Use Auto Layout where it genuinely improves editability.

However, do NOT nest unnecessary Auto Layout containers.

Avoid deeply nested Auto Layout structures that could cause the entire page to collapse when transferred to Figma Design.

Use clear parent-child relationships.

The hierarchy should remain simple and understandable.

For example:

Desktop Frame
→ Section
→ Content Container
→ Content

rather than:

Desktop Frame
→ Auto Layout
→ Auto Layout
→ Auto Layout
→ Auto Layout
→ Content

==================================================
HORIZONTAL SIZING
=================

For major desktop sections:

Width:
Fill container

For the main desktop page:

Width:
1440px

For content containers:

Maximum width:
1200–1280px

For columns:

Use explicit proportions or fixed grid columns where appropriate.

Do not allow individual content elements to determine the width of the entire page.

==================================================
12 COLUMN GRID
==============

Use a 12-column desktop grid.

Desktop width:

1440px

Content width:

approximately 1200px

Gutter:

approximately 24px

Use the grid consistently for:

Hero
About sections
Services
Director cards
CTA
Footer

==================================================
HERO
====

The hero should remain approximately full width.

The architectural image should occupy the intended large area.

Text should remain on the left.

Do not allow the hero image or text container to determine the width of the entire page.

Maintain the same visual appearance as the current preview.

==================================================
SERVICES
========

Maintain the current six-service layout.

Desktop should display the services horizontally in an appropriate grid.

Do NOT stack everything vertically on desktop.

Services should remain visually balanced across the 1440px frame.

==================================================
RESPONSIVE BEHAVIOUR
====================

Create separate responsive behaviour for:

Desktop:
1440px

Tablet:
768px

Mobile:
390px

IMPORTANT:

Do not use the mobile layout to determine the desktop layout.

The desktop layout must remain a proper 1440px design.

When the viewport becomes smaller, sections may collapse into fewer columns.

Desktop should NOT collapse into a mobile-style narrow column.

==================================================
EDITABILITY
===========

The generated design must be easy to edit in regular Figma Design.

Make sure:

* Text remains editable
* Images remain replaceable
* Buttons remain editable
* Cards remain editable
* Components remain identifiable
* Sections remain individually selectable
* Major sections are not flattened into a single image
* Layout containers are clearly structured
* Auto Layout does not prevent normal editing

Do not flatten the website into screenshots.

==================================================
COMPONENTS
==========

Create reusable components for:

Navbar
Buttons
Service Cards
Director Cards
Value Cards
Section Headers
CTA
Footer
Form Fields

Components should maintain sensible dimensions.

==================================================
DO NOT CHANGE THE DESIGN
========================

This is extremely important.

Do NOT redesign the website.

Keep the existing:

* Navy colour
* Gold colour
* Cream background
* Typography
* Images
* Logo
* Layout style
* Content
* Section order
* Visual hierarchy
* Overall aesthetic

The current Figma Make preview is visually correct.

The only thing I want you to improve is the underlying layout architecture so that the website transfers into a regular Figma Design file correctly.

==================================================
FINAL CHECK
===========

Before completing the generation, verify:

1. Desktop frame is exactly 1440px wide.
2. Website does not collapse horizontally.
3. Hero spans the intended desktop width.
4. Services display correctly across the desktop.
5. Footer spans the full desktop width.
6. Content containers remain centred.
7. Text remains editable.
8. Images remain editable.
9. Components remain editable.
10. The design remains visually identical to the current preview.
11. The layout remains stable when copied into a normal Figma Design file.
12. Mobile responsiveness still works independently.

Generate the corrected version now.

Do not redesign the website.

Fix the underlying layout and sizing architecture only.
