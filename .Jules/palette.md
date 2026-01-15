## 2025-05-18 - Fake Interactive Elements
**Learning:** The application used `<span>` elements with `cursor-pointer` for critical accessibility controls ("Skip to Main Content", Font Resize), rendering them inaccessible to keyboard and screen reader users.
**Action:** Always verify that interactive elements use semantic HTML (`<button>`, `<a>`) or have appropriate ARIA roles and key handlers. Prioritize converting "utility" links in headers to proper semantic elements.
