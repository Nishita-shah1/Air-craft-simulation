## 2025-05-15 - Vite Entry Point Missing
**Learning:** The `index.html` file was missing the `<script type="module" src="/index.tsx"></script>` tag, causing the application to fail to load (blank screen) even though the dev server reported success.
**Action:** Always check `index.html` for the entry point script tag if the application fails to render the root component.

## 2025-05-15 - Optimizing File Uploads
**Learning:** Storing large Base64 strings in React state causes performance issues and memory bloat.
**Action:** Use `URL.createObjectURL` for previews and store `File` objects in state. Defer Base64 conversion until the moment the data is needed (e.g., API call).
