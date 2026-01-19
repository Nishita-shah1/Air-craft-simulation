## 2024-05-23 - Table Input Accessibility
**Learning:** Inputs inside table cells (like radio buttons) often get detached from their visual labels (sibling cells) in the accessibility tree.
**Action:** Always add explicit `aria-label` or `aria-labelledby` to inputs within tables to ensure screen reader users know what they are selecting.
