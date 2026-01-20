## 2025-05-15 - Accessible Radio Buttons in Tables
**Learning:** Radio buttons placed in table cells separate from their labels (e.g., "Select" column vs "Name" column) are invisible to screen readers if not explicitly linked.
**Action:** Always use `aria-labelledby` on the input pointing to the `id` of the cell containing the label text when `label` wrapping isn't possible.
