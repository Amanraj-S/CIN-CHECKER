# Interface direction

Module 02 implements the palette in [theme.css](../src/theme.css). The reusable [Button](../src/components/Button.tsx) supports disabled and busy states, a 44px minimum height at default text size and a reduced-motion spinner. Keep a meaningful label while busy. The [preview](../src/DesignPreview.tsx) demonstrates the disclosure and text statuses. The checker layout below is planned.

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
4. After validation show totals, search and filters, CSV action, then table or stacked mobile cards with expandable details, copy and separate sandbox lookup. End with a minimal footer.

Retain focus on predictable controls, announce counts and failures politely and label disclosure state. Use a visible offset focus ring, 44px target goal, wrapping long tokens and text alongside status icons. Provide hover, pressed, disabled and busy feedback. Verify 4.5:1 ordinary text and 3:1 necessary control contrasts on actual backgrounds, keyboard order, zoom and reflow against [WCAG 2.2](https://www.w3.org/TR/WCAG22/). No conformance claim.
