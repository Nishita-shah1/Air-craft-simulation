## 2026-01-18 - Table Row Selection Accessibility
**Learning:** Radio buttons placed inside table cells often lack accessible labels because their visual label is in a sibling cell. Using `aria-label` with dynamic content (e.g., country name) provides necessary context for screen reader users navigating by form controls.
**Action:** Always verify that input elements in data tables have explicit accessible names referencing the row's primary identifier.
