## 2026-02-01 - Optimizing File Previews and Fixing Entry Point
**Learning:** Storing large file previews as Base64 strings in React state causes performance issues and memory bloat. Also, `index.html` was missing the script tag for `index.tsx`, causing the app to fail silently.
**Action:** Use `URL.createObjectURL` for previews and `File` objects in state. Verify `index.html` includes the entry point script.
