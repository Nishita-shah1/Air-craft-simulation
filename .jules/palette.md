## 2025-05-21 - Accessible Data Tables
**Learning:** Form inputs inside table cells (like radio buttons) are frequently orphaned from their labels, which reside in sibling cells. This makes them invisible to screen readers.
**Action:** Use `aria-labelledby` on the input element, referencing the ID of the cell containing the label text, to strictly associate them without changing visual layout.
