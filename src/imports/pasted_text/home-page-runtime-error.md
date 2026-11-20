The Home page is STILL broken with this runtime error:

**ReferenceError: ServiceCardGrid is not defined**

The reasoning panel claims that ServiceCardGrid is defined, but the actual browser runtime proves that it is NOT available in the scope where Home renders it.

Do not assume the previous fix worked.

I need you to inspect the actual source code and fix the runtime problem at the source.

==================================================
STEP 1 — INSPECT THE ACTUAL CODE
================================

Inspect `src/pages/Home.tsx` and determine exactly why:

`<ServiceCardGrid />`

is producing:

`ReferenceError: ServiceCardGrid is not defined`

Do not rely on the previous reasoning output.

Check for:

* Incorrect component scope
* Component declared inside another function
* Incorrect import
* Missing import
* Incorrect component name
* Duplicate declarations
* Stale references
* Conditional declarations
* Incorrect export/import
* Broken intermediate edits
* HMR/cache inconsistencies
* A component that exists in source code but is not available at runtime

==================================================
STEP 2 — USE THE SIMPLEST RELIABLE FIX
======================================

If `ServiceCardGrid` is currently causing the runtime error, do NOT keep patching the existing broken reference.

Instead, rebuild the service-card rendering using a simple, reliable React structure.

The Home page must render the six existing service cards directly or through a clearly defined top-level React component.

If you keep `ServiceCardGrid`, define it as a module-level component BEFORE it is used by `Home`.

It must NOT be nested inside another component or function.

Use a single unambiguous definition.

For example, the structure should conceptually be:

ServiceCard component
↓
ServiceCardGrid component
↓
Home component

All required components must exist in the correct scope before Home attempts to render them.

==================================================
STEP 3 — PRESERVE THE EXISTING DESIGN
=====================================

This is a BUG FIX ONLY.

Do NOT redesign the website.

Do NOT change:

* Colours
* Typography
* Card dimensions
* Card spacing
* Icons
* Card content
* Card descriptions
* Background
* Grid layout
* Desktop layout
* Mobile layout
* Navigation
* Hero
* CTA
* Footer
* Any other page

The six existing service cards must look exactly as they did before this error occurred.

The cards are:

01 — LAND AGGREGATION

02 — LAND SUBLEASING

03 — JOINT VENTURES

04 — CONSTRUCTION

05 — EV CHARGING STATIONS

06 — BATTERY SWAPPING

==================================================
STEP 4 — REMOVE THE BROKEN RUNTIME STATE
========================================

Make sure there is only ONE authoritative implementation of the service-card grid.

Remove any stale or duplicate references that could cause:

`ServiceCardGrid is not defined`

Do not leave an unused broken `<ServiceCardGrid />` reference somewhere else in Home.tsx.

Search the entire project for:

`ServiceCardGrid`

and make sure every reference is valid.

==================================================
STEP 5 — VERIFY THE ACTUAL RUNTIME
==================================

Do not consider the task complete merely because TypeScript compiles.

The actual preview must render successfully.

Verify:

1. Home page loads.
2. No "Unexpected Application Error" appears.
3. No `ReferenceError` appears.
4. ServiceCardGrid is actually available at runtime.
5. All six service cards appear.
6. The browser console/runtime contains no ServiceCardGrid error.
7. Other pages still work.
8. Desktop layout is unchanged.
9. Mobile layout is unchanged.

If necessary, perform a clean rebuild/reload after fixing the component.

==================================================
STEP 6 — ONLY AFTER THE PAGE WORKS
==================================

Once the Home page is confirmed working, address the original interaction issue.

The original issue was:

**Card 05 — EV CHARGING STATIONS**

was permanently displaying its hover state.

Fix this WITHOUT changing the visual design.

The correct behaviour is:

PAGE LOAD:
All six cards are in their DEFAULT state.

POINTER ENTERS CARD 05:
Card 05 displays its existing hover appearance.

POINTER LEAVES CARD 05:
Card 05 immediately returns to its default appearance.

Do NOT create a persistent selected state.

Do NOT set Card 05 as active by default.

Do NOT modify the existing hover styling.

All six cards must have independent hover behaviour.

==================================================
IMPORTANT
=========

Do NOT tell me the problem is fixed based only on the reasoning panel.

The actual preview must successfully render.

If the current implementation of ServiceCardGrid is corrupted, replace the broken implementation with a clean, simple top-level implementation while preserving the exact existing visual design.

Do not make any unrelated changes.
