# CDL Studio V16 - interactive editorial experience

V16 extends the approved V15 visual language rather than replacing it. The original routes and localized page set are preserved; the reference HTML head is unchanged except for the additional versioned stylesheet. Sitemap, robots and structured metadata on GitHub are unchanged.

## Implementation
- 51 interior content heroes refreshed with 8 themed WebP concept illustrations (265,022 bytes total), reused by relevant service and guide cards and the 5 homepages. Concept images are labeled and are not represented as clinical cases. Original portfolio images remain in the gallery.
- 40 visual explorers with native disclosure controls, expand/collapse, and contextual image selection; remaining source content stays in the DOM.
- 33 informational preparation checklists (193 checkbox items) with progress/reset; no server submission, no patient entries, no storage of checkbox state.
- 120 native FAQ disclosure items, guide search on the existing Romanian guide hub, 5 filtered portfolio galleries with filter-aware image viewer navigation, 5 four-step collaboration flow panels with buttons and swipe, and 5 privacy contents lists.
- Viewport-entry transitions, restrained image changes and hover feedback. Supports system reduced-motion preference and a footer motion toggle, with optional gallery autoplay disabled in reduced-motion mode.
- New controls localized in Romanian, English, French, Spanish and Italian; existing page translation coverage remains unchanged. Selected Romanian diacritics corrected in visible copy, not a complete linguistic audit.
- Native disclosure functionality works without JS; search/filter/progress and selected visual imagery are progressive enhancements.

## Verification
- Static validation: 66 pages, 3,579 local references/assets/fragment links tested, no missing assets or links, duplicate IDs, missing H1, invalid aria-controls references or unlabeled checklist controls. Head metadata equality verified except added stylesheet. Node syntax checks on 3 JS files passed.
- Desktop browser QA: V16 services hero rendered; CAD/CAM disclosure changed the contextual illustration and heading; STL checklist advanced 0/5 to 1/5 and reset to 0/5; guide search for "zirconiu" returned 1/6 matching cards; portfolio implant filter returned 2/16 photos and lightbox navigated 1/2 to 2/2; home workflow advanced 1 to 2 in Romanian and English; EN implant page rendered. Responsive CSS is implemented but physical mobile touch, assistive-technology and measured Core Web Vitals audit remain pending.
- No merge, no production deployment, no change to main or Dental Portal backend.

Design guidance: W3C WAI Carousel Animations (https://www.w3.org/WAI/tutorials/carousels/animations/) and Understanding WCAG 2.2 2.3.3 Animation from Interactions (https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions). These informed implementation; full WCAG conformance is not claimed.
