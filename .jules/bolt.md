## 2025-05-15 - [Critical Fix] Missing Entry Point & Base64 Bottleneck
**Learning:** The `index.html` was missing the module script tag for `index.tsx`, preventing the app from loading. Also, storing large Base64 strings in React state for image previews causes unnecessary memory usage and re-renders.
**Action:** Always check `index.html` for correct entry point in Vite apps. Use `URL.createObjectURL` for previews and store `File` objects in state, deferring Base64 conversion to the API call.
