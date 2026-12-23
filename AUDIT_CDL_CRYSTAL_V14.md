# CDL Crystal Glass – V14 (review candidate)

## Scope
Baseline: main, 8b918521dc75cf66538950adb0c10167d670ebfb.
66 actual HTML documents: RO 22; EN, FR, ES, IT 11 each. Includes five 404 pages; Google verification file unchanged.
A separate Crystal layer applies a common visual system to every existing page. Existing business identity, real photography, contact endpoints, consent mechanism, analytics identifier, metadata (canonical, hreflang, structured data), sitemap and deployment workflow are retained; contact and privacy business/medical assertions are not expanded. Internal same-site anchor links are relative for offline review. Font files include OFL license notices.

## Benchmark
- Glidewell: clear case submission, product and workflow paths (https://glidewelldental.com/send-case).
- Dentin Labs: lab-first positioning and material/service segmentation (https://www.dentinlabs.com/).
- Smile Design Boutique: premium restrained visual positioning (https://smiledesignboutique.com/our-dental-clinic-in-geneva-switzerland/).
- W3C WCAG 2.2 animation control, visible focus, contrast and minimum target size guidance (https://www.w3.org/WAI/WCAG22/quickref/).
- Google multilingual site documentation (https://developers.google.com/search/docs/specialty/international/localized-versions).

## Visual and functional work
- Editorial display typography and locally hosted Manrope / Playfair Display, with Latin extended glyph support.
- Frosted glass nav, deep sapphire hero, translucent surfaces, responsive grids, consistent states and easier contact hierarchy. Glass blur has an opaque fallback.
- Six-slide image showcase on all five homepages. Existing CDL photographs, localized captions, manual default, explicit play/pause, arrow keys and swipe.
- Shared navigation in five languages, direct translated links where present; links to Romanian-only guides and specialty pages clearly labeled (RO). Romanian interface diacritics corrected for common terms, not a full native-language clinical proofreading.
- No new third-party dependencies or framework migration.

## Validation
Static parse: 66/66 pages, one H1 per page, all page stylesheets linked, no duplicate IDs, no missing aria-controls target, no missing relative local files. Node syntax check on main.js. Font glyph checks for Romanian and Western European languages.
Browser rendering, live interactive regression, actual performance measurements and WCAG conformance not yet verified: Chromium executable is unavailable in the local environment. Review at 320, 390, 768, 1024, 1440 and 1920px before merge, including modal/cookie/form flows. No claim of certified accessibility or native-level translation.
Eleven Romanian-only pages remain without four complete language counterparts (44 absent translations); they are linked transparently rather than duplicating untranslated clinical content or creating incorrect hreflang. Existing full translated content requires editorial review if a complete translation expansion is requested.
