## 2026-01-23 - Table Input Accessibility
**Learning:** Radio buttons inside tables often lack context for screen readers if they are in separate cells from their labels.
**Action:** Use `aria-labelledby` on the input element pointing to the `id` of the cell containing the label text to strictly associate them.
