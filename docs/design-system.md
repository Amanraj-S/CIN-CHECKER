# Interface direction

The [homepage](../src/App.tsx) uses the [theme](../src/theme.css) and [Button](../src/components/Button.tsx). The input uses a monospace textarea, physical line numbers and a live status region. A native dialog holds the format guide. The privacy note sits beneath the full-width mobile action and beside it on larger screens. See [desktop](homepage.png) and [phone](homepage-mobile.png).

The [FileSure homepage](https://www.filesure.in/) places a short headline above a search field, entity choices, a direct Search button and sample links. Its [sample report](https://www.filesure.in/samples/reports/deloitte.pdf#page=18) shows purple branding. The page text was readable but a challenge page prevented stylesheet inspection. Exact colors, font, radii, button geometry and spacing remain unverified. No confirmed token differences. The following are independent design choices based on the brief.

|Role|Proposed value|
|---|---|
|Action and hover|#6D28D9 and #5B21B6 with white text|
|Accent and tint|#8B5CF6 decorative only, #F5F3FF background|
|Canvas and surface|#FAFAFC and #FFFFFF|
|Text|#18181B primary, #64748B secondary on white only|
|Dividers|#E5E7EB, use stronger boundaries for essential controls|
|Success, error, warning|#15803D, #B91C1C, #B45309 on white with text and icon|

Use system sans, 16px body, 1.5 line height and monospace identifiers. Start with 8px spacing increments, 16px phone gutters, 24px card padding on desktop, 12px corners and minimal shadow. Use Lucide with accessible names. No copied marks.

First screen in reading order

1. Small product header, H1, one sentence about local checks.
2. Persistent textarea label, Try sample data, examples, line count and privacy note.
3. Visible Check IDs, secondary Clear. Keep empty controls understandable. Ask before replacing existing input with samples.
4. On submission, focus the results heading. The same table becomes stacked cards below 48rem. Each disclosure shows original text and decoded fields. Use page navigation for large batches.

Retain focus on predictable controls, announce counts and failures politely and label disclosure state. Use a visible offset focus ring, 44px target goal, wrapping long tokens and text alongside status icons. Provide hover, pressed, disabled and busy feedback. Verify 4.5:1 ordinary text and 3:1 necessary control contrasts on actual backgrounds, keyboard order, zoom and reflow against [WCAG 2.2](https://www.w3.org/TR/WCAG22/). No conformance claim.
