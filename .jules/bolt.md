## 2025-02-18 - [Misleading Project Structure]
**Learning:** The project mimics Next.js App Router (`app/page.tsx`) but is a Vite SPA. `App.tsx` exists in the root but is completely unused (dead code). The actual entry point is `index.tsx` mounting `app/page.tsx`. `index.html` was also missing the entry script tag.
**Action:** Always verify which component is actually mounted in `index.tsx`. Do not assume `App.tsx` is the root. Check `index.html` for script tags if the app renders blank.
