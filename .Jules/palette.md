## 2025-05-21 - Table-based Radio Inputs
**Learning:** The `CountrySelector` component uses a `<table>` layout for radio button selection, which breaks the standard implicit `<label>` association. Screen readers cannot associate the radio button in one cell with the text in another cell automatically.
**Action:** Use `aria-labelledby` linked to a unique ID (generated via `useId`) on the label cell to explicitly associate table-based inputs with their descriptors.
