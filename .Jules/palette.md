## 2026-01-21 - Table Inputs Accessibility
**Learning:** Radio buttons inside tables are often disassociated from their row labels, making them inaccessible to screen readers who only hear "radio button" without context.
**Action:** Always link table inputs to their row labels using `aria-labelledby` pointing to the ID of the cell containing the label text.
