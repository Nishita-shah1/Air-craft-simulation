## 2025-02-19 - Critical Fix & Performance Pattern
**Learning:** The application entry point `index.tsx` was missing from `index.html`, preventing the app from loading. Always verify entry points.
**Action:** Ensure `index.html` contains `<script type="module" src="/index.tsx"></script>`.

**Learning:** `FileReader` reading to Base64 for previews blocks the main thread and duplicates large strings in state.
**Action:** Use `URL.createObjectURL(file)` for previews and pass `File` objects around. Defer Base64 conversion until API call time.
