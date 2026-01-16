## 2025-10-26 - Accessible Radio Buttons in Tables
**Learning:** In data tables, radio buttons often lack direct visual labels. Users navigating via screen reader context need to know what the radio button selects.
**Action:** Always add `aria-label` (e.g., `aria-label="Select [Item Name]"`) to radio inputs in tables when a visual `<label>` isn't structurally feasible.
