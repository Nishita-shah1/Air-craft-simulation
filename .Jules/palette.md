## 2026-01-24 - Accessible Table Inputs
**Learning:** Inputs within table cells (like radio buttons) are often disassociated from their visual labels (other cells in the row). Standard `<label>` doesn't work well across table cells.
**Action:** Use `aria-labelledby` on the input pointing to the `id` of the cell containing the label text to ensure screen readers announce the context correctly.
