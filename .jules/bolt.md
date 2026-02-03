## 2026-02-03 - [Vite Entry Point Missing]
**Learning:** The project was missing the entry point script in `index.html`, causing the app to fail to mount. This is a critical configuration for Vite apps.
**Action:** Always check `index.html` for the `<script type="module" src="...">` tag when working with Vite projects, especially if the app fails to render.
