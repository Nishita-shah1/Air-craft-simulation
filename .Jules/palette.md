## 2024-05-22 - [Form Accessibility Pattern]
**Learning:** Form inputs in this codebase often lack programmatic association with their labels, relying only on visual proximity.
**Action:** Always use `useId` to link `label` (htmlFor) and `input` (id), and `aria-describedby` for helper text.
