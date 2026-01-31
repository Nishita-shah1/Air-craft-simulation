## 2026-01-31 - [Missing Entry Point in index.html]
**Learning:** The `index.html` file was missing the module script import for `index.tsx`, causing the application to fail to render entirely.
**Action:** Always verify `index.html` entry points in Vite projects if the app renders a blank page during verification.

## 2026-01-31 - [Deferred Base64 Conversion]
**Learning:** Converting files to Base64 immediately upon selection causes unnecessary memory spikes and UI freezing.
**Action:** Use `URL.createObjectURL` for immediate previews and defer `FileReader` operations until the data is actually needed (e.g., form submission).
