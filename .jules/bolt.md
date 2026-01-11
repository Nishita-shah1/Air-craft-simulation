## 2024-05-22 - [Optimizing Image Preview with Object URLs]
**Learning:** Storing and rendering large Base64 strings in React state/DOM is memory inefficient and can cause UI jank. `URL.createObjectURL(file)` creates a lightweight string reference to the file in memory, which is much faster for previews.
**Action:** Use `URL.createObjectURL` for image previews and only convert to Base64 when absolutely necessary (e.g., API calls). Ensure to `revokeObjectURL` to avoid memory leaks.
