## 2026-02-05 - Table-based Radio Selection
**Learning:** The `CountrySelector` implemented radio buttons inside a table without grouping (`name`) or labeling (`aria-labelledby`), making it inaccessible to screen readers.
**Action:** When using radio buttons in tables, always ensure they share a `name` attribute and use `aria-labelledby` pointing to the row header or label cell.
