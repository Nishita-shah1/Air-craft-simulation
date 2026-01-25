## 2026-01-25 - [Table Radio Inputs]
**Learning:** Radio buttons inside tables often cannot use wrapping `<label>` tags due to HTML structure constraints. Using `aria-labelledby` pointing to the cell containing the label text is the robust accessible pattern.
**Action:** Always check table-based forms for missing explicit label associations.
